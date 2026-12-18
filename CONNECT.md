# Connect Contraption on iPad

These are setup instructions for a coding agent running on the user's Mac. Answer in the user's language. If the user only asked how this works, explain it without installing anything or starting pairing. For a connection request, help the user pair the open project. Pairing alone gives no instruction to inspect or edit it.

## Check for a live connection first

Look for Contraption's `connection_status` and `pair_ipad` tools in this client. If available, skip installation and follow **Pair** below. Use the same MCP session throughout. If a live server is already registered but its tools aren't loaded, refresh the client or ask the user to start a fresh session. Leave existing event, folder and simulator servers in place.

## First-time setup

The Mac needs Node.js 22 or later, Xcode or its Command Line Tools, and an agent with local stdio MCP support. Check `node --version` and `xcrun --find swift`. If this is a remote environment, explain that the server and pairing window must run on the Mac on the same Wi-Fi as the iPad.

Explain that the setup installs the Contraption skill and registers a local MCP server. Follow the client's normal installation permissions. Never request pairing secrets or credentials in chat.

1. For Codex, check `codex mcp list` and the existing skills directory. If the skill is missing, use the built-in skill installer with the [contraption directory](https://github.com/titansofindustry/contraption-skill/tree/main/contraption) in `titansofindustry/contraption-skill`. The default path is `~/.codex/skills/contraption`. Respect a custom `CODEX_HOME`. Keep any existing installation intact.
2. If the live server is missing, use the installed script's absolute path. Choose an unused name such as `contraption-live` if `contraption` is taken.

   ```sh
   codex mcp add contraption -- node "${CODEX_HOME:-$HOME/.codex}/skills/contraption/scripts/bridge.mjs" --live
   ```

3. For other local MCP clients, use the [standalone release](https://github.com/titansofindustry/contraption-skill/releases/latest/download/contraption.zip). Extract its entire `contraption` folder to a persistent location. Register `node` with the absolute path to `contraption/scripts/bridge.mjs` and `--live` as separate arguments. The agent instructions are in `contraption/SKILL.md`.
4. Refresh tools. If a new session is required, tell the user to start one and say “Connect my iPad to Contraption” or “Verbind mijn iPad met Contraption”. A standalone process launched for a single call cannot maintain the session.

## Pair

Call `connection_status`. If disconnected, call `pair_ipad` once. The Mac displays a private code in a separate window. If waiting for the iPad or for project access, keep that window open. Never request the code, invitation or QR image in chat. If already connected, confirm that and stop unless the user requested more. If awaiting review, leave the current proposal intact.

**English** — On iPad, open the desired project and choose **••• → Settings → Connections → Connect to Mac**. Enter the ten digits shown on the Mac, including leading zeroes, then tap **Find Mac**. Verify the Mac and project, tap **Connect and share**, and leave the sheet open. Older builds use **••• → MCP edits → Connect to Mac**.

**Nederlands** — Open het gewenste project op de iPad en kies **••• → Instellingen → Verbindingen → Verbind met Mac**. Voer de tien cijfers van de Mac in, ook de nullen vooraan. Tik op **Zoek Mac**, controleer de Mac en het project, tik op **Verbind en deel** en laat het venster open. Kies in oudere versies **••• → Bewerken met MCP → Verbind met Mac**.

If discovery fails, check Wi-Fi and Local Network access. **Advanced** (**Geavanceerd**) offers QR scanning and pasting an invitation. A code is single-use and expires after two minutes. When the user confirms pairing, check `connection_status` again. Confirm success only when connected. For further requests follow [the skill](https://github.com/titansofindustry/contraption-skill/blob/main/contraption/SKILL.md). The user reviews each proposal on iPad.
