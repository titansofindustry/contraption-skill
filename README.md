# Contraption for iPad

Build a mini app or widget with Claude Code, Gemini CLI, Codex or another local coding client. Your iPad hosts the tools directly over HTTPS. The skill includes a Python client, English and Dutch control references, and TypeScript definitions.

[Connect now](CONNECT.md) · [Download v0.2.0](https://github.com/titansofindustry/contraption-skill/releases/download/v0.2.0/contraption.zip) · [English API](contraption/references/API.en.md) · [Nederlandse API](contraption/references/API.nl.md) · [TypeScript](contraption/references/Contraption.d.ts)

## Get started

1. On the iPad open a project and choose **••• → Settings → Connections → Start sharing → Copy instructions**.
2. Paste the message into Claude Code, Gemini CLI or Codex running on the same private Wi-Fi. Each can follow the same [setup guide](CONNECT.md) using local shell access and Python 3 with TLS 1.3. You can also use your own HTTPS or MCP client.
3. Compare the six digits on both devices. Check the permissions and tap **Allow connection**. Keep the app in the foreground.

Try asking *Create a mini app called Star counter. Give it a big button and a score label. Tap it twice in the preview and show me the result.*

The client can edit the open project and create new ones by default. Turn off **Auto-accept changes** to review each batch first. Access to other projects is opt-in. Designs, code and starting values may be sent to your client's provider. Review JavaScript before playing. Tap **Sharing → Stop sharing** to disconnect.

## Optional installation

The copied message works without a permanent installation. To keep the [skill](contraption/SKILL.md), unzip the archive and add the entire `contraption` folder to your client's skills directory. Alternatively, ask your client to read the included `SKILL.md` from the extracted folder. The helper runs once per request. No desktop server is installed.

Developers can use [Streamable HTTP MCP or REST](CONNECT.md#implement-your-own-client) with the same 29 tools. The session ends after 30 minutes, on entering Play, when the app goes into the background or when you stop sharing.

## Nederlands

Open je project en kies **••• → Instellingen → Verbindingen → Start delen → Kopieer instructies**. Plak het bericht in Claude Code, Gemini CLI of Codex op een computer op hetzelfde wifinetwerk. Vergelijk de zes cijfers, controleer de toegangsrechten en tik op **Sta verbinding toe**.

Je assistent mag standaard het huidige project bewerken en nieuwe projecten maken. Zet **Wijzigingen automatisch accepteren** uit om wijzigingen eerst te bekijken. Toegang tot alle projecten staat standaard uit. Controleer de code voordat je het project start. Tik op **Delen → Stop delen** om de verbinding te verbreken.

Probeer *Maak een mini-app waarin ik sterren kan verzamelen. Voeg een grote knop en een score toe. Tik twee keer op de knop en laat me het resultaat zien.*

## Older builds · Oudere versies

If the iPad shows **Connect to Mac** or **Verbind met Mac**, use the [v0.1.1 setup guide](https://github.com/titansofindustry/contraption-skill/blob/v0.1.1/README.md) and [v0.1.1 archive](https://github.com/titansofindustry/contraption-skill/releases/download/v0.1.1/contraption.zip). Use this exact archive in place of any older links to `main` or `latest`.
