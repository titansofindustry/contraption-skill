#!/usr/bin/env python3
"""Direct HTTPS client for Contraption on iPad. Uses only Python's standard library."""
import argparse
import hashlib
import hmac
import http.client
import ipaddress
import json
import os
from pathlib import Path
import re
import secrets
import ssl
import sys
import time
import urllib.parse


class NotApproved(ValueError):
    pass


def profile_path(name):
    if not re.fullmatch("[a-z0-9][a-z0-9_-]{0,47}", name):
        raise ValueError("Use lowercase letters, digits, - or _ in a profile name.")
    return Path.home() / ".contraption" / (name + ".json")


def write_private(file, session):
    with os.fdopen(os.open(file, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600), "w") as out:
        json.dump(session, out)


def wait_for_approval(session, file, save_as):
    target = profile_path(save_as) if save_as else None
    deadline = time.monotonic() + 120
    while True:
        try:
            result = request(session, "/api/v1/connection_status", {})
            break
        except NotApproved:
            if time.monotonic() >= deadline:
                raise ValueError("Approval timed out. Check the iPad before pairing again.")
            time.sleep(1.5)
    if target and result.get("remembered") is True:
        if os.name != "posix":
            raise ValueError("Saving a profile requires POSIX private file permissions.")
        folder = target.parent
        folder.mkdir(mode=0o700, exist_ok=True)
        if folder.is_symlink() or folder.stat().st_uid != os.getuid() or folder.stat().st_mode & 0o077:
            raise ValueError("Use a private ~/.contraption directory with mode 0700.")
        if target.exists():
            if target.is_symlink() or target.stat().st_mode & 0o077 or json.loads(target.read_text()) != session:
                raise ValueError("Profile already exists. Choose another profile name or forget the old one.")
        else:
            write_private(target, session)
        if file.resolve() != target.resolve():
            file.unlink()
        result["savedProfile"] = save_as
    return result


def request(session, path, body):
    url = urllib.parse.urlsplit(session["url"])
    ip = ipaddress.IPv4Address(url.hostname or "")
    if not (url.port and session["url"] == f"https://{ip}:{url.port}"
            and any(ip in ipaddress.ip_network(net) for net in
                    ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16", "127.0.0.1/32"))):
        raise ValueError("Use the local https://IP:port shown on iPad.")
    if not getattr(ssl, "HAS_TLSv1_3", False):
        raise ValueError("Use a Python 3 build with TLS 1.3 support (e.g. Homebrew Python on macOS).")
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    context.minimum_version = ssl.TLSVersion.TLSv1_3
    # This one socket uses the exact per-session leaf pin instead of a public CA.
    context.check_hostname = False
    context.verify_mode = ssl.CERT_NONE
    client = http.client.HTTPSConnection(str(ip), url.port, timeout=12, context=context)
    client.auto_open = False
    try:
        client.connect()
        digest = hashlib.sha256(client.sock.getpeercert(binary_form=True)).hexdigest()
        if not hmac.compare_digest(digest, session["fingerprint"]):
            raise ValueError("Certificate mismatch. Get fresh instructions from the iPad.")
        headers = {"Accept": "application/json, text/event-stream", "Content-Type": "application/json",
                   "Authorization": "Bearer " + session["token"]}
        if path == "/mcp":
            headers["MCP-Protocol-Version"] = "2025-11-25"
        client.request("POST", path, json.dumps(body, allow_nan=False).encode(), headers)
        reply = client.getresponse()
        text = reply.read().decode()
        if reply.status == 401:
            raise NotApproved("HTTP 401 — waiting for approval or access revoked.")
        if reply.status not in (200, 202):
            raise ValueError(f"HTTP {reply.status} — {text}")
        return json.loads(text) if text else {"status": "accepted"}
    finally:
        client.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("--session", type=Path, help="Private file inside a temporary directory")
    source.add_argument("--profile", help="Previously remembered local client name")
    commands = parser.add_subparsers(dest="command", required=True)
    pair = commands.add_parser("pair")
    pair.add_argument("url")
    pair.add_argument("fingerprint")
    pair.add_argument("--name", default="Contraption client")
    wait = commands.add_parser("wait", help="Wait for iPad approval without repeating pairing")
    wait.add_argument("--save-as", help="Save a private profile only after Allow and remember")
    for action in ("call", "mcp"):
        sub = commands.add_parser(action)
        sub.add_argument("method", help="REST tool name or JSON-RPC method")
        sub.add_argument("params", nargs="?", default="{}", help="JSON object or - for stdin")
    commands.add_parser("forget")
    args = parser.parse_args()
    if args.profile is not None and args.command in ("pair", "wait"):
        parser.error("Use --session for a new pairing.")
    file = profile_path(args.profile) if args.profile is not None else args.session
    if args.command == "pair":
        pin = args.fingerprint.lower().replace(":", "")
        if not re.fullmatch("[a-f0-9]{64}", pin):
            raise ValueError("Expected the SHA-256 fingerprint shown on iPad.")
        session = {"url": args.url, "fingerprint": pin, "token": secrets.token_hex(32)}
        write_private(file, session)
        try:
            result = request(session, "/pair", {"name": args.name})
        except Exception:
            file.unlink()
            raise
    else:
        if file.is_symlink() or (os.name == "posix" and file.stat().st_mode & 0o077):
            raise ValueError("Use a private session file.")
        session = json.loads(file.read_text())
        if set(session) != {"url", "fingerprint", "token"}:
            raise ValueError("Invalid session file.")
        if args.command == "forget":
            file.unlink()
            return
        if args.command == "wait":
            print(json.dumps(wait_for_approval(session, file, args.save_as)))
            return
        params = json.loads(sys.stdin.read() if args.params == "-" else args.params)
        if not isinstance(params, dict):
            raise ValueError("Arguments must be a JSON object.")
        if args.command == "mcp":
            body = {"jsonrpc": "2.0", "method": args.method, "params": params}
            if not args.method.startswith("notifications/"):
                body["id"] = secrets.token_hex(8)
            result = request(session, "/mcp", body)
        else:
            if not re.fullmatch("[a-z_]+", args.method):
                raise ValueError("Invalid tool name.")
            result = request(session, "/api/v1/" + args.method, params)
    print(json.dumps(result, ensure_ascii=False))


if __name__ == "__main__":
    try:
        main()
    except (ConnectionRefusedError, TimeoutError, ConnectionResetError, http.client.RemoteDisconnected):
        sys.exit("Open Contraption on iPad. Resume or tap Reconnect, then check connection_status with the same credentials before retrying.")
    except (OSError, ValueError, http.client.HTTPException, KeyError) as error:
        sys.exit(str(error))
