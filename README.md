# Contraption for iPad

Build a mini app or widget with Claude Code, Gemini CLI, Codex or another local coding client. Your iPad hosts the tools directly over HTTPS. The skill includes a Python client, English and Dutch control references, and TypeScript definitions.

[Connect now](CONNECT.md) · [Download v0.3.0](https://github.com/titansofindustry/contraption-skill/releases/download/v0.3.0/contraption.zip) · [English API](contraption/references/API.en.md) · [Nederlandse API](contraption/references/API.nl.md) · [TypeScript](contraption/references/Contraption.d.ts)

## Get started

1. On the iPad open a project and choose **••• → Settings → Connections → Start sharing and copy instructions**.
2. Paste the message into Claude Code, Gemini CLI or Codex running on the same private Wi-Fi. Each can follow the same [setup guide](CONNECT.md) using local shell access and Python 3 with TLS 1.3. You can also use your own HTTPS or MCP client.
3. Compare the six digits on both devices. Review the permissions. Tap **Allow once** for this session or **Allow and remember** to save this client for up to 90 days.

**Next time** · Open the project you want to share, check the permissions and tap **Reconnect** in Connections. Ask the same client to use its saved profile. No code or copied message is needed. If you switch apps, sharing pauses and resumes when you return to the same Wi-Fi address. **Forget** removes the pairing on iPad. Ask your client to forget its local profile too.

Try asking *Create a mini app called Star counter. Give it a big button and a score label. Tap it twice in the preview and show me the result.*

The client can edit the open project and create new ones by default. Turn off **Auto-accept changes** to review each batch first. Access to other projects is opt-in. Designs, code and starting values may be sent to your client's provider. Review JavaScript before playing. Tap **Sharing → Stop sharing** to disconnect.

## Optional installation

The copied message works without a permanent installation. To keep the [skill](contraption/SKILL.md), unzip the archive and add the entire `contraption` folder to your client's skills directory. Alternatively, ask your client to read the included `SKILL.md` from the extracted folder. The helper exits after each command. No desktop server is installed. On macOS and Linux, a remembered profile lives in a private file under `~/.contraption/`. Anyone with access to that file could use the approved session. Keep it private.

Developers can use [Streamable HTTP MCP or REST](CONNECT.md#implement-your-own-client) with the same 29 tools. The current build uses port 49321. Stop sharing, entering Play, closing the process or the 30-minute limit ends the session. A change of Wi-Fi address requires pairing again.

## Nederlands

Open je project en kies **••• → Instellingen → Verbindingen → Start delen en kopieer instructies**. Plak het bericht in Claude Code, Gemini CLI of Codex op een computer op hetzelfde wifinetwerk. Vergelijk de zes cijfers, controleer de toegangsrechten en kies **Sta één keer toe** of **Sta toe en onthoud**. Je kunt één programma tot 90 dagen onthouden.

**Volgende keer** · Open het juiste project en tik bij **Verbindingen** op **Verbind opnieuw**. Vraag je assistent om het bewaarde profiel te gebruiken. Delen pauzeert als je van app wisselt en gaat verder zodra je terugkomt op hetzelfde wifiadres. Tik op **Vergeet** om de koppeling te verwijderen. Laat je assistent ook het lokale profiel verwijderen.

Je assistent mag standaard het huidige project bewerken en nieuwe projecten maken. Zet **Wijzigingen automatisch accepteren** uit om wijzigingen eerst te bekijken. Toegang tot alle projecten staat standaard uit. Controleer de code voordat je het project start. Tik op **Delen → Stop delen** om de verbinding te verbreken.

Probeer *Maak een mini-app waarin ik sterren kan verzamelen. Voeg een grote knop en een score toe. Tik twee keer op de knop en laat me het resultaat zien.*

## Older builds · Oudere versies

Older direct builds with separate Start and Copy buttons support temporary sessions only. If the iPad shows **Connect to Mac** or **Verbind met Mac**, use the [v0.1.1 setup guide](https://github.com/titansofindustry/contraption-skill/blob/v0.1.1/README.md) and [v0.1.1 archive](https://github.com/titansofindustry/contraption-skill/releases/download/v0.1.1/contraption.zip). Use this exact archive in place of any older links to `main` or `latest`.
