# Contraption for Codex

Connect Codex on your Mac to a mini app or widget in Contraption on iPad. Ask how a button works, trace a variable, or propose a change. You review the result on your iPad and decide whether to apply it.

[Download the skill](https://github.com/titansofindustry/contraption-skill/releases/latest/download/contraption.zip) · [Nederlands](#nederlands) · [English API](contraption/references/API.en.md) · [Nederlandse API](contraption/references/API.nl.md) · [TypeScript](contraption/references/Contraption.d.ts)

## Quick start

In Contraption, open **••• → Settings → Connections → Connect to Mac** and tap **Copy message**. Paste it into your coding agent on the Mac. It contains the [public setup instructions](CONNECT.md) and no project data or pairing code. If your client needs a fresh session after setup, start one and ask it to connect again.

## Install on your Mac

You need Codex, Node.js 22 or later, and Xcode or its Command Line Tools. The [skill](contraption/SKILL.md) includes the Mac MCP server and uses only built-in Node.js modules.

1. Ask Codex to install the skill with this prompt.

   ```text
   Use $skill-installer to install https://github.com/titansofindustry/contraption-skill/tree/main/contraption
   ```

   For a manual install, unzip the [release](https://github.com/titansofindustry/contraption-skill/releases/latest/download/contraption.zip) and place the entire `contraption` folder in `~/.codex/skills/` or your custom `$CODEX_HOME/skills/` directory.

2. Run `codex mcp list` in Terminal. If you already have Contraption configured with `--live`, skip registration. Otherwise, register the server once. If another server uses the name `contraption`, choose a different name such as `contraption-live`.

   ```sh
   codex mcp add contraption -- node "${CODEX_HOME:-$HOME/.codex}/skills/contraption/scripts/bridge.mjs" --live
   ```

3. Start a fresh Codex session and ask it to connect.

   ```text
   Use $contraption to connect my iPad and explain how my current project works.
   ```

## Pair one project

1. Connect the Mac and iPad to the same Wi-Fi network. Open the project in Contraption and choose **••• → Settings → Connections → Connect to Mac**. On older builds, choose **Project menu → MCP edits → Connect to Mac**.
2. Enter the 10-digit code from the Mac window on your iPad and tap **Find Mac**. Keep the code out of chat. It works once and expires in two minutes.
3. Check the Mac and project name, tap **Connect and share**, and leave the sheet open. If discovery fails, check Local Network access or use **Advanced** to scan the QR code in the Mac window.

Try asking *“Add a Reset button that sets both scores to zero.”* Compare **Before** and **After** and read the JavaScript. Choose **Apply changes** or **Decline**. You can undo an accepted proposal in one step.

## What gets shared

The live server shares a template of the selected project. It includes labels, starting values and code, which may contain personal information. Saved answers, photos and custom network requests are omitted. Your agent may send what it reads to its model provider.

Tap **Disconnect** to end sharing. Closing the pairing window or sheet, putting Contraption in the background, or reaching the 30-minute session limit also ends sharing. Disconnecting cannot recall information already shared.

## Nederlands

Kies **••• → Instellingen → Verbindingen → Verbind met Mac** op de iPad. Tik op **Kopieer bericht** en plak het in je codeerassistent op de Mac. Je kunt de skill en de MCP-server ook met de opdrachten hierboven installeren. Start een nieuwe Codex-sessie en vraag het volgende.

```text
Gebruik $contraption om mijn iPad te verbinden en uit te leggen hoe mijn project werkt.
```

Verbind beide apparaten met hetzelfde wifinetwerk. Open je project op de iPad en kies **Instellingen → Verbindingen → Verbind met Mac**. Kies in oudere versies **Projectmenu → Bewerken met MCP → Verbind met Mac**. Voer de tien cijfers uit het Mac-venster op je iPad in en tik op **Zoek Mac**. Deel de code nooit in de chat.

Controleer de Mac en het project. Tik op **Verbind en deel** en laat het venster open. Je agent kan de gedeelde teksten, beginwaarden en code naar de aanbieder van het AI-model sturen. Controleer elk voorstel en de JavaScript-code op je iPad. Kies **Pas wijzigingen toe** of **Wijs af**.
