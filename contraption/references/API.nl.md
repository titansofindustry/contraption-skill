# Contraption · Naslagwerk voor onderdelen

Gegenereerd uit het Swift-API-register. [Engels](API.en.md) · [TypeScript](Contraption.d.ts)

De voorbeelden gebruiken standaardnamen. Vervang ze door je eigen namen. De tabellen beschrijven losse onderdelen. Een koppeling kan een waarde alleen-lezen maken. Voor eigen onderdelen toont de editor ook je eigen eigenschappen, methoden en gebeurtenissen.

In een mini-app vervallen stijlwijzigingen zodra je stopt met afspelen. Een tik op het beginscherm bewaart de stijl van de widget. Gebruik `0` voor de automatische lettergrootte en `""` om het lettertype of de labelkleur te herstellen.

Elke functie voor een gebeurtenis krijgt `event` mee. In `event.name` staat de naam van de gebeurtenis. Gebruik in TypeScript de waarde van `kind` en de naam van de gebeurtenis, bijvoorbeeld `Contraption.App.Handler<"checkbox", "onChange">`.

[Afbeelding](#control-image) · [Audio](#control-audio) · [Berekening](#control-calculation) · [Camera](#control-camera) · [Canvas](#control-canvas) · [Datumkiezer](#control-datepicker) · [Deeltjes](#control-particles) · [Dobbelsteen](#control-dice) · [Eigen onderdeel](#control-custom) · [Emoji](#control-emoji) · [Fysicaobject](#control-ball) · [Gegevenstabel](#control-datatable) · [Geluid](#control-sound) · [Getal](#control-number) · [Grafiek](#control-chart) · [Invoerveld](#control-input) · [Joystick](#control-joystick) · [Kaart](#control-map) · [Kalender](#control-calendar) · [Keuzelijst](#control-dropdown) · [Klavier](#control-keyboard) · [Kleurkiezer](#control-colorpicker) · [Klok](#control-clock) · [Knop](#control-button) · [Lijst](#control-list) · [micro:bit](#control-microbit) · [Navigatiebalk](#control-navigation) · [Netwerk](#control-network) · [Paneel](#control-sheet) · [Penseel](#control-brush) · [Pop-up](#control-popup) · [Raster](#control-grid) · [Recorder](#control-recorder) · [Richtingstoetsen](#control-dpad) · [Ring](#control-ring) · [Schakelaar](#control-toggle) · [Schildpad](#control-turtle) · [Schuifknop](#control-slider) · [Segmenten](#control-segmented) · [Selectievakje](#control-checkbox) · [Sprite](#control-sprite) · [Stappenknop](#control-stepper) · [Stickers](#control-sticker) · [Stopwatch](#control-stopwatch) · [Symbool](#control-symbol) · [Tabbalk](#control-tabs) · [Tabel](#control-table) · [Tekenen](#control-drawing) · [Tekst](#control-text) · [Tekstballon](#control-bubble) · [Timer](#control-timer) · [Video](#control-video) · [Voortgang](#control-progress) · [Vorm](#control-shape) · [Willekeurig getal](#control-random) · [Zoeklijst](#control-searchlist)

Vergelijk in `onChange(event)` de waarden `event.value` en `event.previousValue`. `event.source` is `user`, `code` of `system`. Invoervelden reageren op wijzigingen door de gebruiker. Code kan een veld instellen zonder de functie aan te roepen. Weergaven melden een gewijzigde waarde één keer per actie.

## Globale functies en objecten

Gebruik in TypeScript `Contraption.App.Globals` of `Contraption.Widget.Globals`. Gebruik `app.open(screens.Home)` met de JavaScript-naam van je scherm. Bij annuleren kan een dienst `null` teruggeven.

| Signatuur | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `vars: Row` | `vars` | Lees of wijzig projectvariabelen via hun naam, bijvoorbeeld vars.score. | ✓ |
| `controls: DefaultControls` | `controls` | Zoek een onderdeel via de JavaScript-naam, bijvoorbeeld controls.Button1. | ✓ |
| `language: string` | `language` | De huidige taalcode, en of nl. | ✓ |
| `alert(message?: unknown): void` | `alert("Hello!")` | Toon een melding in Start. | ✓ |
| `confirm(message?: unknown): boolean` | `confirm("Continue?")` | Stel een ja-neevraag in Start. | ✓ |
| `prompt(message?: unknown, initial?: string): string \| null` | `prompt("Name?")` | Vraag tekst in Start. Annuleren geeft null. | ✓ |
| `random(min: number, max: number): number` | `random(1, 10)` | Kies een geheel getal inclusief beide grenzen. | ✓ |
| `randomColor(): string` | `randomColor()` | Kies een willekeurige hexkleur. | ✓ |
| `console.log(...values: unknown[]): void` | `console.log("Hello!")` | Toon waarden in de console. | ✓ |
| `math.evaluate(expression: string, digits?: number): number` | `math.evaluate("2 + 3")` | Bereken een uitdrukking met optioneel het aantal decimalen. | ✓ |
| `screens: Readonly<Record<string, Screen>>` | `screens` | Zoek een scherm via de naam. Open het met app.open(screens.Home). | — |
| `breakpoint(watch?: Record<string, unknown>): void` | `breakpoint()` | Pauzeer de app en bekijk de waarden. | — |
| `celebrate(): void` | `celebrate()` | Laat confetti vallen. | — |
| `wait(milliseconds: number): Promise<void>` | `await wait(500)` | Pauzeer deze functie tot 60.000 milliseconden. | — |
| `app.screen: Screen` | `app.screen` | Het scherm dat nu zichtbaar is. | — |
| `app.name: string` | `app.name` | De naam van het appobject. | — |
| `app.kind: string` | `app.kind` | Het type van het object, app. | — |
| `app.inspect(): Record<string, unknown>` | `app.inspect()` | Lees de huidige toestand van de app. | — |
| `app.open(target: Screen \| number, params?: Row): void` | `app.open(0)` | Open een scherm via een verwijzing of index vanaf nul. Lees de parameters in event.params. | — |
| `storage.get(key: string, fallback?: unknown): unknown` | `storage.get("score", 0)` | Lees bewaarde JSON of geef de vervangwaarde terug, standaard null. | — |
| `storage.set(key: string, value: unknown): void` | `storage.set("score", 10)` | Bewaar JSON in dit project. Alle sleutels samen mogen 16 KB gebruiken. | — |
| `storage.remove(key: string): void` | `storage.remove("score")` | Verwijder een bewaarde waarde. | — |
| `device.playTone(note?: number, milliseconds?: number): Promise<void>` | `await device.playTone(0, 300)` | Speel een noot van −12 tot 24. Gebruik await om noten na elkaar te spelen. | — |
| `device.vibrate(): void` | `device.vibrate()` | Vraag een trilling op ondersteunde apparaten. | — |
| `device.locate(): Promise<Position \| null>` | `await device.locate()` | Vraag één gps-meting met een tik, dubbele tik of lange druk. Beschikbaar in `onTap`, `onHold`, `onDoubleTap`. | — |
| `device.motion(): Promise<Motion \| null>` | `await device.motion()` | Meet beweging één keer met een tik, dubbele tik of lange druk. Beschikbaar in `onTap`, `onHold`, `onDoubleTap`. | — |
| `device.speak(text: string, language?: string): Promise<boolean \| null>` | `await device.speak("Hello!")` | Lees tekst voor, eventueel in een taal zoals nl-BE. | — |
| `device.listen(seconds?: number): Promise<string \| null>` | `await device.listen(3)` | Zet spraak om in tekst. | — |
| `device.takePhoto(): Promise<string \| null>` | `await device.takePhoto()` | Maak een foto en geef de afbeeldingscode terug. | — |
| `device.scan(): Promise<string \| null>` | `await device.scan()` | Lees een streepjescode of QR-code. | — |
| `device.battery(): Promise<number \| null>` | `await device.battery()` | Lees het batterijpercentage. | — |
| `device.flashlight(enabled?: boolean): Promise<boolean \| null>` | `await device.flashlight(true)` | Zet de zaklamp aan of uit. | — |
| `device.heading(): Promise<number \| null>` | `await device.heading()` | Lees één keer de kompasrichting in graden. | — |
| `device.watchMotion(): Promise<boolean \| null>` | `await device.watchMotion()` | Stuur onTilt en onShake naar het actieve scherm. | — |
| `device.stopMotion(): Promise<boolean \| null>` | `await device.stopMotion()` | Stop onTilt en onShake. | — |
| `device.watchHeading(): Promise<boolean \| null>` | `await device.watchHeading()` | Stuur onHeading naar het actieve scherm. | — |
| `device.stopHeading(): Promise<boolean \| null>` | `await device.stopHeading()` | Stop de kompasmetingen. Gps blijft apart werken. | — |
| `device.listenLevel(seconds?: number): Promise<number \| null>` | `await device.listenLevel()` | Meet het relatieve microfoonvolume. | — |
| `device.record(seconds?: number): Promise<string \| null>` | `await device.record(3)` | Neem tot 60 seconden geluid op. | — |
| `device.playRecording(): Promise<boolean \| null>` | `await device.playRecording()` | Speel de laatste opname af. | — |
| `location.watch(): Promise<boolean \| null>` | `await location.watch()` | Stuur onPosition naar het actieve scherm. | — |
| `location.stop(): Promise<boolean \| null>` | `await location.stop()` | Stop gps-metingen. Het kompas blijft apart werken. | — |
| `ai.ask(question: string): Promise<string \| null>` | `await ai.ask("Why is the sky blue?")` | Stel een vraag aan het model op dit apparaat. | — |
| `ai.translate(text: string, language: string): Promise<string \| null>` | `await ai.translate("Hello", "Dutch")` | Vertaal tekst naar de gevraagde taal. | — |
| `ai.summarize(text: string): Promise<string \| null>` | `await ai.summarize("One day…")` | Vat tekst samen. | — |
| `ai.classify(text: string, categories: string): Promise<string \| null>` | `await ai.classify("Pear", "fruit or vegetable")` | Kies een categorie voor een tekst. | — |
| `ai.extract(text: string, fields: string): Promise<Record<string, unknown> \| null>` | `await ai.extract("Buddy is 7", "name, age")` | Haal de gevraagde velden als JSON uit tekst. | — |
| `ai.describe(image: string): Promise<string \| null>` | `await ai.describe("sample")` | Herken voorwerpen met een afbeeldingscode van photos.pick(). | — |
| `ai.readText(image: string): Promise<string \| null>` | `await ai.readText("sample")` | Lees tekst op een afbeelding via de afbeeldingscode. | — |
| `photos.pick(): Promise<string \| null>` | `await photos.pick()` | Kies een foto en geef de afbeeldingscode terug. | — |
| `files.pick(): Promise<string \| null>` | `await files.pick()` | Lees een UTF-8-tekstbestand tot 32 KB. | — |
| `calendar.addEvent(title: string, start: string): Promise<boolean \| null>` | `await calendar.addEvent("Party", "2030-01-01T12:00:00Z")` | Voeg een afspraak van een uur toe vanaf een ISO 8601-tijdstip. | — |
| `notifications.schedule(message: string, seconds?: number): Promise<boolean \| null>` | `await notifications.schedule("Hello!", 60)` | Plan een melding na een aantal seconden. | — |
| `clipboard.copy(text: string): Promise<boolean \| null>` | `await clipboard.copy("Hello!")` | Kopieer tekst naar het klembord. | — |
| `share(value: string): Promise<boolean \| null>` | `await share("Hello!")` | Open het deelmenu voor tekst of een afbeeldingscode. | — |
| `openURL(url: string): Promise<boolean \| null>` | `await openURL("https://example.com")` | Vraag om een link te openen. | — |
| `projects.send(project: string, message: string): Promise<boolean \| null>` | `await projects.send("Buddy", "Hi!")` | Stuur een bericht naar een ander project op deze iPad. | — |
| `projects.receive(): Promise<InboxMessage \| null>` | `await projects.receive()` | Lees het volgende bericht of null als de inbox leeg is. | — |
| `nearby.join(room: string): Promise<string \| null>` | `await nearby.join("campfire")` | Neem deel aan een kamer in de buurt en lees je apparaatnaam. | — |
| `nearby.send(message: string): Promise<boolean \| null>` | `await nearby.send("Hi!")` | Stuur een bericht naar je kamer. | — |
| `nearby.leave(): Promise<boolean \| null>` | `await nearby.leave()` | Verlaat de kamer. | — |
| `nearby.sendRecording(): Promise<boolean \| null>` | `await nearby.sendRecording()` | Stuur je opname naar de kamer. | — |
| `nearby.playRecording(): Promise<boolean \| null>` | `await nearby.playRecording()` | Speel de laatst ontvangen opname af. | — |
| `socket.connect(url: string): Promise<boolean \| null>` | `await socket.connect("wss://example.com")` | Open een beveiligde WebSocket-verbinding. | — |
| `socket.send(message: string): Promise<boolean \| null>` | `await socket.send("Hi!")` | Stuur tekst via de WebSocket. | — |
| `socket.close(): Promise<boolean \| null>` | `await socket.close()` | Sluit de WebSocket. | — |
| `mqtt.connect(url: string): Promise<boolean \| null>` | `await mqtt.connect("wss://example.com/mqtt")` | Maak via WebSocket verbinding met een MQTT-broker. | — |
| `mqtt.subscribe(topic: string): Promise<boolean \| null>` | `await mqtt.subscribe("hello")` | Luister naar een MQTT-onderwerp. | — |
| `mqtt.publish(topic: string, message: string): Promise<boolean \| null>` | `await mqtt.publish("hello", "Hi!")` | Publiceer een bericht op een onderwerp. | — |
| `mqtt.close(): Promise<boolean \| null>` | `await mqtt.close()` | Verbreek de MQTT-verbinding. | — |
| `bluetooth.connect(service: string, characteristic: string): Promise<string \| null>` | `await bluetooth.connect("6E400001-B5A3-F393-E0A9-E50E24DCCA9E", "6E400002-B5A3-F393-E0A9-E50E24DCCA9E")` | Maak verbinding met de UUID’s van de dienst en het kenmerk. | — |
| `bluetooth.write(text: string): Promise<boolean \| null>` | `await bluetooth.write("Hi!")` | Stuur tekst naar het verbonden apparaat. | — |
| `bluetooth.disconnect(): Promise<boolean \| null>` | `await bluetooth.disconnect()` | Verbreek de Bluetooth-verbinding. | — |
| `microbit.connect(): Promise<string \| null>` | `await microbit.connect()` | Maak verbinding met eigen UART-firmware op een micro:bit. | — |
| `microbit.send(text: string): Promise<boolean \| null>` | `await microbit.send("Hi!")` | Stuur tekst via UART naar de micro:bit. | — |
| `microbit.disconnect(): Promise<boolean \| null>` | `await microbit.disconnect()` | Verbreek de verbinding met de micro:bit. | — |

## Appgebeurtenissen

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onStart` | Wanneer de app start | — |
| `onResume` | Wanneer de app hervat | — |

## Schermgebeurtenissen

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onOpen` | Bij het openen van dit scherm | `event.params: Row` |
| `onAppear` | Wanneer het scherm verschijnt | `event.params: Row` |
| `onDisappear` | Wanneer het scherm verdwijnt | — |
| `onGamepad` | Bij invoer van de controller | `event.button: string`, `event.value: number` |
| `onShake` | Bij schudden | — |
| `onTilt` | Bij kantelen | `event.x: number`, `event.y: number`, `event.z: number`, `event.screenX: number`, `event.screenY: number` |
| `onPosition` | Bij verandering van positie | `event.latitude: number`, `event.longitude: number`, `event.accuracy: number` |
| `onHeading` | Bij verandering van richting | `event.degrees: number` |
| `onMessage` | Bij ontvangst van een bericht | `event.message: string`, `event.sender: string` |

<a id="control-image"></a>

## Afbeelding · `Image1`

Zet een foto op het canvas.

`kind` · `image`

| Eigenschap | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `image: string \| undefined` | `controls.Image1.image = "photo1"` | Een tijdelijke fotoverwijzing van de camera of fotokiezer. Begint als undefined. | — |
| `visible: boolean` | `controls.Image1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. | ✓ |
| `frame: number` | `controls.Image1.frame = 0` | Kies een beeld en pauzeer daar. Het eerste beeld is 0. | — |
| `readonly frameCount: number` | `controls.Image1.frameCount` | Het aantal beelden in de animatie. | — |
| `readonly animating: boolean` | `controls.Image1.animating` | Waar tijdens het afspelen van de beelden. | — |
| `readonly name: string` | `controls.Image1.name` | De JavaScript-naam van dit object. | ✓ |
| `readonly kind: string` | `controls.Image1.kind` | Het type van dit object. | ✓ |
| `x: number` | `controls.Image1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. | — |
| `y: number` | `controls.Image1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. | — |
| `readonly width: number` | `controls.Image1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `readonly height: number` | `controls.Image1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `scale: number` | `controls.Image1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. | — |
| `rotation: number` | `controls.Image1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. | — |
| `opacity: number` | `controls.Image1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. | — |
| `backgroundColor: string` | `controls.Image1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". | ✓ |
| `velocityX: number` | `controls.Image1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. | — |
| `velocityY: number` | `controls.Image1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. | — |
| `gravity: number` | `controls.Image1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. | — |
| `restitution: number` | `controls.Image1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. | — |

| Methode | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `play(): void` | `controls.Image1.play()` | Speel de beelden uit de sprite-editor in een lus af. | — |
| `stop(): void` | `controls.Image1.stop()` | Pauzeer op het huidige beeld. | — |
| `clone(): this & { removeClone(): void }` | `controls.Image1.clone()` | Geef een tijdelijke kopie terug. Bewaar die in een variabele en roep removeClone() aan op de kopie om ze te verwijderen. | — |
| `show(): void` | `controls.Image1.show()` | Toon het onderdeel opnieuw. | ✓ |
| `hide(): void` | `controls.Image1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Image1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Image1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Image1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Image1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. | — |
| `bounce(): Promise<void>` | `await controls.Image1.bounce()` | Spring omhoog en land op dezelfde plek. | — |
| `shake(): Promise<void>` | `await controls.Image1.shake()` | Laat dit onderdeel heen en weer wiebelen. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Image1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. | — |
| `inspect(): Record<string, unknown>` | `controls.Image1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. | ✓ |

| Gebeurtenis | Wanneer | Velden | Widget |
|---|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onTap` | Bij tikken | — | ✓ |
| `onDoubleTap` | Bij dubbel tikken | — | Alleen afspelen |
| `onHold` | Bij lang indrukken | — | Alleen afspelen |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onShow` | Bij zichtbaar worden | — | ✓ |
| `onHide` | Bij verbergen | — | ✓ |
| `onFrame` | Bij elke spelstap | `event.dt: number` | — |
| `onCollision` | Bij aanraking van een ander onderdeel | `event.other: ControlRef` | — |

<a id="control-audio"></a>

## Audio · `Audio1`

Speel een geluidsbestand af met afspeel- en pauzeknoppen.

`kind` · `audio`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Audio1.value = "Hello"` | De gekozen bestandsnaam. Kies een ander bestand in de speler. |
| `visible: boolean` | `controls.Audio1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Audio1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Audio1.kind` | Het type van dit object. |
| `x: number` | `controls.Audio1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Audio1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Audio1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Audio1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Audio1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Audio1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Audio1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Audio1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Audio1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Audio1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Audio1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Audio1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Audio1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Audio1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Audio1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Audio1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Audio1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Audio1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Audio1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Audio1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Audio1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Audio1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-calculation"></a>

## Berekening · `Calculation1`

Bereken een uitdrukking met knoppen als toetsen.

`kind` · `calculation`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: number` | `controls.Calculation1.value = 2` | Het huidige getal. Gebruik += 1 om er één bij op te tellen. |
| `readonly name: string` | `controls.Calculation1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Calculation1.kind` | Het type van dit object. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `key(): void` | `controls.Calculation1.key()` | Stuur de knoptekst als rekentoets vanuit de tikgebeurtenis van de knop. Beschikbaar in `onTap`, `onHold`, `onDoubleTap`, `onTouch`, `onRelease`. |
| `inspect(): Record<string, unknown>` | `controls.Calculation1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onResult` | Bij berekening | `event.value: number` |
| `onChange` | Bij wijziging van de formule | `event.value: string`, `event.previousValue: string`, `event.source: string` |

<a id="control-camera"></a>

## Camera · `Camera1`

Maak tijdens het spelen een foto.

`kind` · `camera`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Camera1.value = "Hello"` | Tijdelijke verwijzing naar de foto. Geef die door aan de eigenschap image van een afbeelding. |
| `visible: boolean` | `controls.Camera1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Camera1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Camera1.kind` | Het type van dit object. |
| `x: number` | `controls.Camera1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Camera1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Camera1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Camera1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Camera1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Camera1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Camera1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Camera1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Camera1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Camera1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Camera1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Camera1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Camera1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Camera1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Camera1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Camera1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Camera1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Camera1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Camera1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Camera1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Camera1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Camera1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-canvas"></a>

## Canvas · `Canvas1`

Maak een vangspel met een bewegende speler en vallende voorwerpen.

`kind` · `canvas`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `readonly running: boolean` | `controls.Canvas1.running` | True zolang het spel loopt. |
| `visible: boolean` | `controls.Canvas1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `penX: number` | `controls.Canvas1.penX = 2` | Horizontale tekenpositie vanaf de linkerrand. |
| `penY: number` | `controls.Canvas1.penY = 2` | Verticale tekenpositie vanaf de bovenrand. |
| `heading: number` | `controls.Canvas1.heading = 2` | Tekenrichting in graden. Bij 0 teken je naar rechts en bij 90 omlaag. |
| `readonly name: string` | `controls.Canvas1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Canvas1.kind` | Het type van dit object. |
| `x: number` | `controls.Canvas1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Canvas1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Canvas1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Canvas1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Canvas1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Canvas1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Canvas1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Canvas1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Canvas1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Canvas1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Canvas1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Canvas1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `toggleGame(): void` | `controls.Canvas1.toggleGame()` | Start of pauzeer het spel bij een tik, het openen van een scherm of verzenden. Beschikbaar in `onGamepad`, `onButtonA`, `onButtonB`, `onTap`, `onOpen`, `onSubmit`, `onHold`, `onDoubleTap`, `onTouch`, `onRelease`, `onCheck`, `onUncheck`, `onSlideEnd`, `onRowTap`, `onBarTap`. |
| `forward(distance: number, color?: string): void` | `controls.Canvas1.forward(30)` | Teken dit aantal punten vooruit. Je kunt als tweede argument een kleur meegeven. |
| `turn(degrees: number): void` | `controls.Canvas1.turn(90)` | Draai met de klok mee in graden. Gebruik een negatieve hoek voor een draai naar links. |
| `circle(x: number, y: number, radius: number, color?: string): void` | `controls.Canvas1.circle(40, 40, 20, "blue")` | Teken een gevulde cirkel met de x en y van het middelpunt, de straal en de kleur. |
| `rect(x: number, y: number, width: number, height: number, color?: string): void` | `controls.Canvas1.rect(10, 10, 60, 30, "teal")` | Teken een rechthoek met x, y, breedte, hoogte en kleur. |
| `line(x1: number, y1: number, x2: number, y2: number, color?: string): void` | `controls.Canvas1.line(0, 0, 80, 60, "purple")` | Trek een lijn van het eerste naar het tweede paar coördinaten in de gekozen kleur. |
| `write(text: string \| number \| boolean, x: number, y: number, color?: string): void` | `controls.Canvas1.write("⭐", 40, 40, "black")` | Teken tekst op x, y in de gekozen kleur. |
| `clear(): void` | `controls.Canvas1.clear()` | Wis de tekening. De pen behoudt haar positie en richting. |
| `show(): void` | `controls.Canvas1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Canvas1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Canvas1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Canvas1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Canvas1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Canvas1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Canvas1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Canvas1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Canvas1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Canvas1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onCatch` | Bij het vangen | `event.lives: number` |
| `onMiss` | Bij missen | `event.lives: number` |
| `onGameOver` | Bij speleinde | `event.lives: number` |
| `onStart` | Bij starten | — |
| `onPause` | Bij pauzeren | — |
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |
| `onFrame` | Bij elke spelstap | `event.dt: number` |
| `onCollision` | Bij aanraking van een ander onderdeel | `event.other: ControlRef` |

<a id="control-datepicker"></a>

## Datumkiezer · `DatePicker1`

Kies een datum in een compact veld.

`kind` · `datePicker`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.DatePicker1.value = "2026-03-01"` | Lees of wijzig de gekozen datum als JJJJ-MM-DD, bijvoorbeeld 2028-02-29. |
| `visible: boolean` | `controls.DatePicker1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.DatePicker1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.DatePicker1.kind` | Het type van dit object. |
| `x: number` | `controls.DatePicker1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.DatePicker1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.DatePicker1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.DatePicker1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.DatePicker1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.DatePicker1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.DatePicker1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.DatePicker1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.DatePicker1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.DatePicker1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.DatePicker1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.DatePicker1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.DatePicker1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.DatePicker1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.DatePicker1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.DatePicker1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.DatePicker1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.DatePicker1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.DatePicker1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.DatePicker1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.DatePicker1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.DatePicker1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-particles"></a>

## Deeltjes · `Particles1`

Voeg een regen van bewegende stippen toe.

`kind` · `particles`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Particles1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Particles1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Particles1.kind` | Het type van dit object. |
| `x: number` | `controls.Particles1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Particles1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Particles1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Particles1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Particles1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Particles1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Particles1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Particles1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Particles1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Particles1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Particles1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Particles1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `burst(): void` | `controls.Particles1.burst()` | Laat deeltjes uit elkaar spatten. |
| `show(): void` | `controls.Particles1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Particles1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Particles1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Particles1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Particles1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Particles1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Particles1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Particles1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Particles1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Particles1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |
| `onFrame` | Bij elke spelstap | `event.dt: number` |
| `onCollision` | Bij aanraking van een ander onderdeel | `event.other: ControlRef` |

<a id="control-dice"></a>

## Dobbelsteen · `Dice1`

Gooi met één tik een getal van **1** tot **6**.

`kind` · `dice`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: number` | `controls.Dice1.value = 2` | Het huidige getal. Gebruik += 1 om er één bij op te tellen. |
| `visible: boolean` | `controls.Dice1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Dice1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Dice1.kind` | Het type van dit object. |
| `x: number` | `controls.Dice1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Dice1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Dice1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Dice1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Dice1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Dice1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Dice1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Dice1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Dice1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Dice1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Dice1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Dice1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Dice1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Dice1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Dice1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Dice1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Dice1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Dice1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Dice1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Dice1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Dice1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Dice1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onTap` | Bij het gooien | `event.value: number`, `event.previousValue: number` |
| `onChange` | Bij een andere waarde | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-custom"></a>

## Eigen onderdeel · `Custom1`

Maak een herbruikbaar onderdeel uit kleinere onderdelen. Elke kopie heeft eigen waarden.

`kind` · `custom`

| Eigenschap | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `visible: boolean` | `controls.Custom1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. | ✓ |
| `readonly name: string` | `controls.Custom1.name` | De JavaScript-naam van dit object. | ✓ |
| `readonly kind: string` | `controls.Custom1.kind` | Het type van dit object. | ✓ |
| `x: number` | `controls.Custom1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. | — |
| `y: number` | `controls.Custom1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. | — |
| `readonly width: number` | `controls.Custom1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `readonly height: number` | `controls.Custom1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `scale: number` | `controls.Custom1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. | — |
| `rotation: number` | `controls.Custom1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. | — |
| `opacity: number` | `controls.Custom1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. | — |
| `backgroundColor: string` | `controls.Custom1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". | ✓ |
| `velocityX: number` | `controls.Custom1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. | — |
| `velocityY: number` | `controls.Custom1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. | — |
| `gravity: number` | `controls.Custom1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. | — |
| `restitution: number` | `controls.Custom1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. | — |

| Methode | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `show(): void` | `controls.Custom1.show()` | Toon het onderdeel opnieuw. | ✓ |
| `hide(): void` | `controls.Custom1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Custom1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Custom1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Custom1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Custom1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. | — |
| `bounce(): Promise<void>` | `await controls.Custom1.bounce()` | Spring omhoog en land op dezelfde plek. | — |
| `shake(): Promise<void>` | `await controls.Custom1.shake()` | Laat dit onderdeel heen en weer wiebelen. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Custom1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. | — |
| `inspect(): Record<string, unknown>` | `controls.Custom1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. | ✓ |

| Gebeurtenis | Wanneer | Velden | Widget |
|---|---|---|---|
| `onTap` | Bij tikken | — | ✓ |
| `onShow` | Bij zichtbaar worden | — | ✓ |
| `onHide` | Bij verbergen | — | ✓ |

<a id="control-emoji"></a>

## Emoji · `Emoji1`

Laat iemand met gezichtjes een stemming kiezen.

`kind` · `emoji`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Emoji1.value = "B"` | De gekozen optie. Gebruik de exacte tekst van een keuze. |
| `visible: boolean` | `controls.Emoji1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Emoji1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Emoji1.kind` | Het type van dit object. |
| `x: number` | `controls.Emoji1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Emoji1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Emoji1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Emoji1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Emoji1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Emoji1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Emoji1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Emoji1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Emoji1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Emoji1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Emoji1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Emoji1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `select(index: number): string` | `controls.Emoji1.select(0)` | Kies een optie op nummer en geef de tekst terug. De eerste is 0. Dit activeert onChange niet. |
| `show(): void` | `controls.Emoji1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Emoji1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Emoji1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Emoji1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Emoji1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Emoji1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Emoji1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Emoji1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Emoji1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Emoji1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-ball"></a>

## Fysicaobject · `Ball1`

Maak een bal die beweegt en tegen de randen van het canvas botst.

`kind` · `ball`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Ball1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Ball1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Ball1.kind` | Het type van dit object. |
| `x: number` | `controls.Ball1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Ball1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Ball1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Ball1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Ball1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Ball1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Ball1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Ball1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Ball1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Ball1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Ball1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Ball1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `clone(): this & { removeClone(): void }` | `controls.Ball1.clone()` | Geef een tijdelijke kopie terug. Bewaar die in een variabele en roep removeClone() aan op de kopie om ze te verwijderen. |
| `show(): void` | `controls.Ball1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Ball1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Ball1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Ball1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Ball1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Ball1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Ball1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Ball1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Ball1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Ball1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |
| `onFrame` | Bij elke spelstap | `event.dt: number` |
| `onCollision` | Bij aanraking van een ander onderdeel | `event.other: ControlRef` |

<a id="control-datatable"></a>

## Gegevenstabel · `DataTable1`

Bewaar gegevens in rijen en kolommen. Dit onderdeel levert de gegevens voor tabellen en grafieken.

`kind` · `dataTable`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `readonly rows: Row[]` | `controls.DataTable1.rows` | Een kopie van de rijen. Gebruik add(), update() of remove() om de tabel te wijzigen. |
| `readonly name: string` | `controls.DataTable1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.DataTable1.kind` | Het type van dit object. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `add(fields: Row): void` | `controls.DataTable1.add({value: 5})` | Voeg een rij toe met kolomnamen en waarden. Ontbrekende velden krijgen hun standaardwaarde. |
| `update(index: number, fields: Row): void` | `controls.DataTable1.update(0, {value: 5})` | Wijzig velden in een bestaande rij. De eerste rij is 0. |
| `remove(index: number): void` | `controls.DataTable1.remove(0)` | Verwijder een bestaande rij op nummer. De eerste rij is 0. |
| `sum(column: string): number` | `controls.DataTable1.sum("value")` | Geef de som van een getalkolom terug. |
| `addRow(): void` | `controls.DataTable1.addRow()` | Open het formulier voor een nieuwe rij tijdens het spelen. Probeer het bij een tik, het openen van een scherm of verzenden. Beschikbaar in `onGamepad`, `onButtonA`, `onButtonB`, `onTap`, `onOpen`, `onSubmit`, `onHold`, `onDoubleTap`, `onTouch`, `onRelease`, `onCheck`, `onUncheck`, `onSlideEnd`, `onRowTap`, `onBarTap`. |
| `inspect(): Record<string, unknown>` | `controls.DataTable1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: number`, `event.previousValue: number`, `event.source: string`, `event.row?: Row`, `event.index?: number` |
| `onAdd` | Bij het toevoegen van een rij | `event.row: Row`, `event.index: number` |
| `onEdit` | Bij het bewerken van een rij | `event.row: Row`, `event.index: number` |
| `onDelete` | Bij het verwijderen van een rij | `event.row: Row`, `event.index: number` |

<a id="control-sound"></a>

## Geluid · `Sound1`

Speel noten vanuit andere onderdelen. Geluid staat bij de componenten boven het canvas.

`kind` · `sound`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `readonly name: string` | `controls.Sound1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Sound1.kind` | Het type van dit object. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `play(note: number): void` | `controls.Sound1.play(event.note)` | Gebruik dit in onNote van het klavier. Geef event.note door om te spelen tot je de toets loslaat. Beschikbaar in `onNote`. |
| `chime(): void` | `controls.Sound1.chime()` | Speel een kort geluid. Gebruik dit buiten onPlay van het geluidsonderdeel. Niet beschikbaar in `onPlay`. |
| `inspect(): Record<string, unknown>` | `controls.Sound1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onPlay` | Bij afspelen van geluid | `event.note: number \| null` |
| `onStop` | Als de laatste noot stopt | — |

<a id="control-number"></a>

## Getal · `Number1`

Toon een getal, bijvoorbeeld een score.

`kind` · `number`

| Eigenschap | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `value: number` | `controls.Number1.value = 2` | Het huidige getal. Gebruik += 1 om er één bij op te tellen. | ✓ |
| `visible: boolean` | `controls.Number1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. | ✓ |
| `fontName: string` | `controls.Number1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. | ✓ |
| `fontSize: number` | `controls.Number1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. | ✓ |
| `readonly name: string` | `controls.Number1.name` | De JavaScript-naam van dit object. | ✓ |
| `readonly kind: string` | `controls.Number1.kind` | Het type van dit object. | ✓ |
| `x: number` | `controls.Number1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. | — |
| `y: number` | `controls.Number1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. | — |
| `readonly width: number` | `controls.Number1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `readonly height: number` | `controls.Number1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `scale: number` | `controls.Number1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. | — |
| `rotation: number` | `controls.Number1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. | — |
| `opacity: number` | `controls.Number1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. | — |
| `backgroundColor: string` | `controls.Number1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". | ✓ |
| `velocityX: number` | `controls.Number1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. | — |
| `velocityY: number` | `controls.Number1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. | — |
| `gravity: number` | `controls.Number1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. | — |
| `restitution: number` | `controls.Number1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. | — |

| Methode | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `increment(amount?: number): number` | `controls.Number1.increment(1)` | Tel een getal op en geef de nieuwe waarde terug. Gebruik een negatief getal om af te trekken. | ✓ |
| `show(): void` | `controls.Number1.show()` | Toon het onderdeel opnieuw. | ✓ |
| `hide(): void` | `controls.Number1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Number1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Number1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Number1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Number1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. | — |
| `bounce(): Promise<void>` | `await controls.Number1.bounce()` | Spring omhoog en land op dezelfde plek. | — |
| `shake(): Promise<void>` | `await controls.Number1.shake()` | Laat dit onderdeel heen en weer wiebelen. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Number1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. | — |
| `inspect(): Record<string, unknown>` | `controls.Number1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. | ✓ |

| Gebeurtenis | Wanneer | Velden | Widget |
|---|---|---|---|
| `onChange` | Bij een andere waarde | `event.value: number`, `event.previousValue: number`, `event.source: string` | ✓ |
| `onTap` | Bij tikken | — | ✓ |
| `onDoubleTap` | Bij dubbel tikken | — | Alleen afspelen |
| `onHold` | Bij lang indrukken | — | Alleen afspelen |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onShow` | Bij zichtbaar worden | — | ✓ |
| `onHide` | Bij verbergen | — | ✓ |

<a id="control-chart"></a>

## Grafiek · `Chart1`

Vergelijk totalen in een staafdiagram.

`kind` · `chart`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Chart1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Chart1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Chart1.kind` | Het type van dit object. |
| `x: number` | `controls.Chart1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Chart1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Chart1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Chart1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Chart1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Chart1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Chart1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Chart1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Chart1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Chart1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Chart1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Chart1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Chart1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Chart1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Chart1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Chart1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Chart1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Chart1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Chart1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Chart1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Chart1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Chart1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onBarTap` | Bij tikken op een staaf | `event.group: string`, `event.value: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-input"></a>

## Invoerveld · `Input1`

Laat iemand een kort antwoord typen.

`kind` · `input`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Input1.value = "Hello"` | Het antwoord in het veld, tot 120 tekens. Stel de voorbeeldtekst in bij de eigenschappen. |
| `visible: boolean` | `controls.Input1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Input1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Input1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Input1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Input1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Input1.kind` | Het type van dit object. |
| `x: number` | `controls.Input1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Input1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Input1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Input1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Input1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Input1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Input1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Input1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Input1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Input1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Input1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Input1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `clear(): void` | `controls.Input1.clear()` | Wis het antwoord en behoud de voorbeeldtekst. |
| `show(): void` | `controls.Input1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Input1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Input1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Input1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Input1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Input1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Input1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Input1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Input1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Input1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onSubmit` | Bij het versturen | `event.value: string` |
| `onFocus` | Bij begin van bewerken | `event.value: string` |
| `onBlur` | Bij einde van bewerken | `event.value: string` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-joystick"></a>

## Joystick · `Joystick1`

Stuur vrij in alle richtingen.

`kind` · `joystick`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Joystick1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Joystick1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Joystick1.kind` | Het type van dit object. |
| `x: number` | `controls.Joystick1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Joystick1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Joystick1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Joystick1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Joystick1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Joystick1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Joystick1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Joystick1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Joystick1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Joystick1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Joystick1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Joystick1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Joystick1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Joystick1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Joystick1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Joystick1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Joystick1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Joystick1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Joystick1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Joystick1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Joystick1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Joystick1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-map"></a>

## Kaart · `Map1`

Toon een plek met een speld op een kaart.

`kind` · `map`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Map1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Map1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Map1.kind` | Het type van dit object. |
| `x: number` | `controls.Map1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Map1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Map1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Map1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Map1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Map1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Map1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Map1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Map1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Map1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Map1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Map1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `center(latitude: number, longitude: number): void` | `controls.Map1.center(50.8466, 4.3528)` | Verplaats de hoofdspeld naar een breedtegraad en lengtegraad. |
| `addPin(latitude: number, longitude: number, label?: string): void` | `controls.Map1.addPin(51.05, 3.72, "Gent")` | Voeg een speld toe met breedtegraad, lengtegraad en naam. |
| `drawRoute(points: Point[]): void` | `controls.Map1.drawRoute([[51.05, 3.72], [51.22, 4.4]])` | Verbind een lijst van breedte- en lengtegraden met een lijn. |
| `clear(): void` | `controls.Map1.clear()` | Verwijder de extra spelden en de route. |
| `show(): void` | `controls.Map1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Map1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Map1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Map1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Map1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Map1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Map1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Map1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Map1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Map1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-calendar"></a>

## Kalender · `Calendar1`

Toon een hele maand en laat iemand een dag kiezen.

`kind` · `calendar`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Calendar1.value = "2026-03-01"` | Lees of wijzig de gekozen datum als JJJJ-MM-DD, bijvoorbeeld 2028-02-29. |
| `visible: boolean` | `controls.Calendar1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Calendar1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Calendar1.kind` | Het type van dit object. |
| `x: number` | `controls.Calendar1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Calendar1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Calendar1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Calendar1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Calendar1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Calendar1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Calendar1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Calendar1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Calendar1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Calendar1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Calendar1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Calendar1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Calendar1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Calendar1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Calendar1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Calendar1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Calendar1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Calendar1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Calendar1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Calendar1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Calendar1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Calendar1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-dropdown"></a>

## Keuzelijst · `Dropdown1`

Kies één optie uit een compact menu.

`kind` · `dropdown`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Dropdown1.value = "B"` | De gekozen optie. Gebruik de exacte tekst van een keuze. |
| `visible: boolean` | `controls.Dropdown1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Dropdown1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Dropdown1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Dropdown1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Dropdown1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Dropdown1.kind` | Het type van dit object. |
| `x: number` | `controls.Dropdown1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Dropdown1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Dropdown1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Dropdown1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Dropdown1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Dropdown1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Dropdown1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Dropdown1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Dropdown1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Dropdown1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Dropdown1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Dropdown1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `select(index: number): string` | `controls.Dropdown1.select(0)` | Kies een optie op nummer en geef de tekst terug. De eerste is 0. Dit activeert onChange niet. |
| `show(): void` | `controls.Dropdown1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Dropdown1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Dropdown1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Dropdown1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Dropdown1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Dropdown1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Dropdown1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Dropdown1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Dropdown1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Dropdown1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-keyboard"></a>

## Klavier · `Keyboard1`

Speel noten met pianotoetsen.

`kind` · `keyboard`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Keyboard1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Keyboard1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Keyboard1.kind` | Het type van dit object. |
| `x: number` | `controls.Keyboard1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Keyboard1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Keyboard1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Keyboard1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Keyboard1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Keyboard1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Keyboard1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Keyboard1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Keyboard1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Keyboard1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Keyboard1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Keyboard1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Keyboard1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Keyboard1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Keyboard1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Keyboard1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Keyboard1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Keyboard1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Keyboard1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Keyboard1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Keyboard1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Keyboard1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onNote` | Bij aanslag | `event.note: number` |
| `onNoteOff` | Bij loslaten van een toets | `event.note: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-colorpicker"></a>

## Kleurkiezer · `ColorPicker1`

Laat iemand een kleur kiezen.

`kind` · `colorPicker`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.ColorPicker1.value = "#00CC88"` | Gekozen kleur als hexcode, zoals "#FF8400". |
| `visible: boolean` | `controls.ColorPicker1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.ColorPicker1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.ColorPicker1.kind` | Het type van dit object. |
| `x: number` | `controls.ColorPicker1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.ColorPicker1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.ColorPicker1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.ColorPicker1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.ColorPicker1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.ColorPicker1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.ColorPicker1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.ColorPicker1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.ColorPicker1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.ColorPicker1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.ColorPicker1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.ColorPicker1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.ColorPicker1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.ColorPicker1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.ColorPicker1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.ColorPicker1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.ColorPicker1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.ColorPicker1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.ColorPicker1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.ColorPicker1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.ColorPicker1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.ColorPicker1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-clock"></a>

## Klok · `Clock1`

Toon de huidige tijd met seconden.

`kind` · `clock`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Clock1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Clock1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Clock1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Clock1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Clock1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Clock1.kind` | Het type van dit object. |
| `x: number` | `controls.Clock1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Clock1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Clock1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Clock1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Clock1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Clock1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Clock1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Clock1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Clock1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Clock1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Clock1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Clock1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Clock1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Clock1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Clock1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Clock1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Clock1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Clock1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Clock1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Clock1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Clock1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Clock1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-button"></a>

## Knop · `Button1`

Voer code uit wanneer iemand op de knop tikt.

`kind` · `button`

| Eigenschap | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `text: string` | `controls.Button1.text = "Hello"` | Het opschrift. Geef een nieuwe tekst van maximaal 100 tekens op. | ✓ |
| `visible: boolean` | `controls.Button1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. | ✓ |
| `fontName: string` | `controls.Button1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. | ✓ |
| `fontSize: number` | `controls.Button1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. | ✓ |
| `labelColor: string` | `controls.Button1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. | ✓ |
| `readonly name: string` | `controls.Button1.name` | De JavaScript-naam van dit object. | ✓ |
| `readonly kind: string` | `controls.Button1.kind` | Het type van dit object. | ✓ |
| `x: number` | `controls.Button1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. | — |
| `y: number` | `controls.Button1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. | — |
| `readonly width: number` | `controls.Button1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `readonly height: number` | `controls.Button1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `scale: number` | `controls.Button1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. | — |
| `rotation: number` | `controls.Button1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. | — |
| `opacity: number` | `controls.Button1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. | — |
| `backgroundColor: string` | `controls.Button1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". | ✓ |
| `velocityX: number` | `controls.Button1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. | — |
| `velocityY: number` | `controls.Button1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. | — |
| `gravity: number` | `controls.Button1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. | — |
| `restitution: number` | `controls.Button1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. | — |

| Methode | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `show(): void` | `controls.Button1.show()` | Toon het onderdeel opnieuw. | ✓ |
| `hide(): void` | `controls.Button1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Button1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Button1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Button1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Button1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. | — |
| `bounce(): Promise<void>` | `await controls.Button1.bounce()` | Spring omhoog en land op dezelfde plek. | — |
| `shake(): Promise<void>` | `await controls.Button1.shake()` | Laat dit onderdeel heen en weer wiebelen. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Button1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. | — |
| `inspect(): Record<string, unknown>` | `controls.Button1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. | ✓ |

| Gebeurtenis | Wanneer | Velden | Widget |
|---|---|---|---|
| `onTap` | Bij tikken | — | ✓ |
| `onChange` | Bij tekstwijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` | ✓ |
| `onDoubleTap` | Bij dubbel tikken | — | Alleen afspelen |
| `onHold` | Bij lang indrukken | — | Alleen afspelen |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onShow` | Bij zichtbaar worden | — | ✓ |
| `onHide` | Bij verbergen | — | ✓ |

<a id="control-list"></a>

## Lijst · `List1`

Kies een rij in een lijst waar je doorheen kunt scrollen.

`kind` · `list`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.List1.value = "B"` | De gekozen optie. Gebruik de exacte tekst van een keuze. |
| `visible: boolean` | `controls.List1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.List1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.List1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.List1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.List1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.List1.kind` | Het type van dit object. |
| `x: number` | `controls.List1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.List1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.List1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.List1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.List1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.List1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.List1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.List1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.List1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.List1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.List1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.List1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `select(index: number): string` | `controls.List1.select(0)` | Kies een optie op nummer en geef de tekst terug. De eerste is 0. Dit activeert onChange niet. |
| `show(): void` | `controls.List1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.List1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.List1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.List1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.List1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.List1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.List1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.List1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.List1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.List1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-microbit"></a>

## micro:bit · `Microbit1`

Bedien een ledscherm van 5×5 met knoppen, beweging en sensoren. Probeer de simulator zonder bordje.

`kind` · `microbit`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `readonly temperature: number` | `controls.Microbit1.temperature` | Temperatuur van het bordje in graden Celsius. |
| `readonly connected: boolean` | `controls.Microbit1.connected` | Waar als je een echte micro:bit gebruikt. |
| `readonly accelerationX: number` | `controls.Microbit1.accelerationX` | Versnelling in milli-g. De zwaartekracht is ongeveer 1024. |
| `readonly accelerationY: number` | `controls.Microbit1.accelerationY` | Versnelling in milli-g. De zwaartekracht is ongeveer 1024. |
| `readonly accelerationZ: number` | `controls.Microbit1.accelerationZ` | Versnelling in milli-g. De zwaartekracht is ongeveer 1024. |
| `visible: boolean` | `controls.Microbit1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Microbit1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Microbit1.kind` | Het type van dit object. |
| `x: number` | `controls.Microbit1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Microbit1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Microbit1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Microbit1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Microbit1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Microbit1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Microbit1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Microbit1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Microbit1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Microbit1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Microbit1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Microbit1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `showIcon(name: string): void` | `controls.Microbit1.showIcon("heart")` | Laat een pictogram oplichten. Kies heart, happy, sad, yes of no. |
| `showText(text: string \| number \| boolean): void` | `controls.Microbit1.showText("Hi!")` | Laat maximaal 17 afdrukbare ASCII-tekens voorbijschuiven. |
| `setPixel(x: number, y: number, on?: boolean): void` | `controls.Microbit1.setPixel(2, 2, true)` | Zet één led aan of uit. Beide coördinaten lopen van 0 tot 4. |
| `clear(): void` | `controls.Microbit1.clear()` | Schakel alle 25 leds uit. |
| `readPin(pin: number): number` | `controls.Microbit1.readPin(0)` | Lees de laatste waarde op pin 0, 1 of 2, van 0 tot 1023. |
| `send(text: string \| number \| boolean): void` | `controls.Microbit1.send("Go!")` | Verstuur maximaal 17 afdrukbare ASCII-tekens. De firmware stuurt ze terug naar onMessage. |
| `show(): void` | `controls.Microbit1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Microbit1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Microbit1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Microbit1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Microbit1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Microbit1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Microbit1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Microbit1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Microbit1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Microbit1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onButtonA` | Als je op A drukt | — |
| `onButtonB` | Als je op B drukt | — |
| `onShake` | Bij schudden | — |
| `onTilt` | Bij kantelen | `event.x: number`, `event.y: number`, `event.z: number` |
| `onTemperature` | Als de temperatuur verandert | `event.temperature: number` |
| `onPinChange` | Als een pin verandert | `event.pin: number`, `event.value: number` |
| `onMessage` | Bij ontvangst van een bericht | `event.message: string`, `event.sender: string` |
| `onConnect` | Bij verbinding | — |
| `onDisconnect` | Bij verbreken van de verbinding | — |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-navigation"></a>

## Navigatiebalk · `Navigation1`

Ga met de pijltjes naar het vorige of volgende scherm. In het midden staat de schermnaam.

`kind` · `navigation`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Navigation1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Navigation1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Navigation1.kind` | Het type van dit object. |
| `x: number` | `controls.Navigation1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Navigation1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Navigation1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Navigation1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Navigation1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Navigation1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Navigation1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Navigation1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Navigation1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Navigation1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Navigation1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Navigation1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `select(index: number): void` | `controls.Navigation1.select(0)` | Open een scherm op nummer. Het eerste scherm is 0. Alleen een keuze van de gebruiker activeert onChange. |
| `show(): void` | `controls.Navigation1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Navigation1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Navigation1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Navigation1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Navigation1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Navigation1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Navigation1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Navigation1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Navigation1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Navigation1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij het navigeren | `event.value: string`, `event.previousValue: string`, `event.source: string`, `event.index: number`, `event.previousIndex: number` |

<a id="control-network"></a>

## Netwerk · `Network1`

Haal gegevens op via een HTTPS-adres en lees een waarde uit het JSON-antwoord.

`kind` · `network`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `readonly value: string` | `controls.Network1.value` | De laatste antwoordwaarde als tekst. Lees ze na het vernieuwen. |
| `readonly name: string` | `controls.Network1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Network1.kind` | Het type van dit object. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `fetch(): void` | `controls.Network1.fetch()` | Vraag gegevens op bij een tik, het openen van een scherm, verzenden of het einde van een timer. Lees het resultaat in onRefresh. Beschikbaar in `onAppear`, `onResume`, `onGamepad`, `onButtonA`, `onButtonB`, `onTap`, `onOpen`, `onFinish`, `onSubmit`, `onHold`, `onDoubleTap`, `onTouch`, `onRelease`, `onCheck`, `onUncheck`, `onSlideEnd`, `onStart`, `onRowTap`, `onBarTap`. |
| `inspect(): Record<string, unknown>` | `controls.Network1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onRefresh` | Bij vernieuwen | `event.value: string` |
| `onError` | Bij een mislukte aanvraag | `event.error: string` |
| `onRequest` | Bij begin van een verzoek | — |

<a id="control-sheet"></a>

## Paneel · `Sheet1`

Toon een bericht op een paneel dat omhoogschuift.

`kind` · `sheet`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string \| boolean` | `controls.Sheet1.value = "Hello"` | Stel het bericht in vóór het openen. Na bevestiging wordt de waarde true. |
| `visible: boolean` | `controls.Sheet1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Sheet1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Sheet1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Sheet1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Sheet1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Sheet1.kind` | Het type van dit object. |
| `x: number` | `controls.Sheet1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Sheet1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Sheet1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Sheet1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Sheet1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Sheet1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Sheet1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Sheet1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Sheet1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Sheet1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Sheet1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Sheet1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Sheet1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Sheet1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Sheet1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Sheet1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Sheet1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Sheet1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Sheet1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Sheet1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Sheet1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Sheet1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: boolean`, `event.previousValue: string \| boolean`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-brush"></a>

## Penseel · `Brush1`

Kies een kleur voor tekenopdrachten.

`kind` · `brush`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Brush1.value = "#00CC88"` | Gekozen kleur als hexcode, zoals "#FF8400". |
| `visible: boolean` | `controls.Brush1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Brush1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Brush1.kind` | Het type van dit object. |
| `x: number` | `controls.Brush1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Brush1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Brush1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Brush1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Brush1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Brush1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Brush1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Brush1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Brush1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Brush1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Brush1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Brush1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Brush1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Brush1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Brush1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Brush1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Brush1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Brush1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Brush1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Brush1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Brush1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Brush1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-popup"></a>

## Pop-up · `Popup1`

Open een kort bericht met een OK-knop.

`kind` · `popup`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string \| boolean` | `controls.Popup1.value = "Hello"` | Stel het bericht in vóór het openen. Na bevestiging wordt de waarde true. |
| `visible: boolean` | `controls.Popup1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Popup1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Popup1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Popup1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Popup1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Popup1.kind` | Het type van dit object. |
| `x: number` | `controls.Popup1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Popup1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Popup1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Popup1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Popup1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Popup1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Popup1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Popup1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Popup1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Popup1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Popup1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Popup1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Popup1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Popup1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Popup1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Popup1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Popup1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Popup1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Popup1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Popup1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Popup1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Popup1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: boolean`, `event.previousValue: string \| boolean`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-grid"></a>

## Raster · `Grid1`

Zet keuzes in drie kolommen.

`kind` · `grid`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Grid1.value = "B"` | De gekozen optie. Gebruik de exacte tekst van een keuze. |
| `visible: boolean` | `controls.Grid1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Grid1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Grid1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Grid1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Grid1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Grid1.kind` | Het type van dit object. |
| `x: number` | `controls.Grid1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Grid1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Grid1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Grid1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Grid1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Grid1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Grid1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Grid1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Grid1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Grid1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Grid1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Grid1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `select(index: number): string` | `controls.Grid1.select(0)` | Kies een optie op nummer en geef de tekst terug. De eerste is 0. Dit activeert onChange niet. |
| `show(): void` | `controls.Grid1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Grid1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Grid1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Grid1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Grid1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Grid1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Grid1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Grid1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Grid1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Grid1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-recorder"></a>

## Recorder · `Recorder1`

Neem een kort geluid op en luister terug.

`kind` · `recorder`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Recorder1.value = "recording"` | Wordt "recording" als je de opname stopt. Tik op afspelen om te luisteren. |
| `visible: boolean` | `controls.Recorder1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Recorder1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Recorder1.kind` | Het type van dit object. |
| `x: number` | `controls.Recorder1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Recorder1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Recorder1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Recorder1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Recorder1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Recorder1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Recorder1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Recorder1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Recorder1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Recorder1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Recorder1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Recorder1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Recorder1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Recorder1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Recorder1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Recorder1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Recorder1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Recorder1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Recorder1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Recorder1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Recorder1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Recorder1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-dpad"></a>

## Richtingstoetsen · `Dpad1`

Stuur in vier richtingen.

`kind` · `dpad`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Dpad1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Dpad1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Dpad1.kind` | Het type van dit object. |
| `x: number` | `controls.Dpad1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Dpad1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Dpad1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Dpad1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Dpad1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Dpad1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Dpad1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Dpad1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Dpad1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Dpad1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Dpad1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Dpad1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Dpad1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Dpad1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Dpad1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Dpad1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Dpad1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Dpad1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Dpad1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Dpad1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Dpad1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Dpad1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-ring"></a>

## Ring · `Ring1`

Vul een cirkel naarmate een getal groeit.

`kind` · `ring`

| Eigenschap | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `value: number` | `controls.Ring1.value = 2` | Het huidige getal. Gebruik += 1 om er één bij op te tellen. | ✓ |
| `visible: boolean` | `controls.Ring1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. | ✓ |
| `fontName: string` | `controls.Ring1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. | ✓ |
| `fontSize: number` | `controls.Ring1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. | ✓ |
| `labelColor: string` | `controls.Ring1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. | ✓ |
| `readonly name: string` | `controls.Ring1.name` | De JavaScript-naam van dit object. | ✓ |
| `readonly kind: string` | `controls.Ring1.kind` | Het type van dit object. | ✓ |
| `x: number` | `controls.Ring1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. | — |
| `y: number` | `controls.Ring1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. | — |
| `readonly width: number` | `controls.Ring1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `readonly height: number` | `controls.Ring1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `scale: number` | `controls.Ring1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. | — |
| `rotation: number` | `controls.Ring1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. | — |
| `opacity: number` | `controls.Ring1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. | — |
| `backgroundColor: string` | `controls.Ring1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". | ✓ |
| `velocityX: number` | `controls.Ring1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. | — |
| `velocityY: number` | `controls.Ring1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. | — |
| `gravity: number` | `controls.Ring1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. | — |
| `restitution: number` | `controls.Ring1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. | — |

| Methode | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `show(): void` | `controls.Ring1.show()` | Toon het onderdeel opnieuw. | ✓ |
| `hide(): void` | `controls.Ring1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Ring1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Ring1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Ring1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Ring1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. | — |
| `bounce(): Promise<void>` | `await controls.Ring1.bounce()` | Spring omhoog en land op dezelfde plek. | — |
| `shake(): Promise<void>` | `await controls.Ring1.shake()` | Laat dit onderdeel heen en weer wiebelen. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Ring1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. | — |
| `inspect(): Record<string, unknown>` | `controls.Ring1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. | ✓ |

| Gebeurtenis | Wanneer | Velden | Widget |
|---|---|---|---|
| `onChange` | Bij een andere waarde | `event.value: number`, `event.previousValue: number`, `event.source: string` | ✓ |
| `onFull` | Als de meter vol is | `event.value: number` | ✓ |
| `onEmpty` | Als de meter leeg is | `event.value: number` | ✓ |
| `onTap` | Bij tikken | — | ✓ |
| `onDoubleTap` | Bij dubbel tikken | — | Alleen afspelen |
| `onHold` | Bij lang indrukken | — | Alleen afspelen |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onShow` | Bij zichtbaar worden | — | ✓ |
| `onHide` | Bij verbergen | — | ✓ |

<a id="control-toggle"></a>

## Schakelaar · `Toggle1`

Zet een instelling aan of uit.

`kind` · `toggle`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: boolean` | `controls.Toggle1.value = true` | True als de schakelaar aanstaat. Zet op false om uit te schakelen. |
| `visible: boolean` | `controls.Toggle1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Toggle1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Toggle1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Toggle1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Toggle1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Toggle1.kind` | Het type van dit object. |
| `x: number` | `controls.Toggle1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Toggle1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Toggle1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Toggle1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Toggle1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Toggle1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Toggle1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Toggle1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Toggle1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Toggle1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Toggle1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Toggle1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `toggle(): boolean` | `controls.Toggle1.toggle()` | Wissel tussen true en false en geef de nieuwe stand terug. |
| `show(): void` | `controls.Toggle1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Toggle1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Toggle1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Toggle1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Toggle1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Toggle1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Toggle1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Toggle1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Toggle1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Toggle1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: boolean`, `event.previousValue: boolean`, `event.source: string` |
| `onCheck` | Bij aanvinken | `event.value: boolean` |
| `onUncheck` | Bij uitvinken | `event.value: boolean` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-turtle"></a>

## Schildpad · `Turtle1`

Stuur een schildpad die al wandelend een lijn tekent.

`kind` · `turtle`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Turtle1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `penX: number` | `controls.Turtle1.penX = 2` | Horizontale tekenpositie vanaf de linkerrand. |
| `penY: number` | `controls.Turtle1.penY = 2` | Verticale tekenpositie vanaf de bovenrand. |
| `heading: number` | `controls.Turtle1.heading = 2` | Tekenrichting in graden. Bij 0 teken je naar rechts en bij 90 omlaag. |
| `readonly name: string` | `controls.Turtle1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Turtle1.kind` | Het type van dit object. |
| `x: number` | `controls.Turtle1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Turtle1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Turtle1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Turtle1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Turtle1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Turtle1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Turtle1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Turtle1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Turtle1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Turtle1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Turtle1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Turtle1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `forward(distance: number, color?: string): void` | `controls.Turtle1.forward(30)` | Teken dit aantal punten vooruit. Je kunt als tweede argument een kleur meegeven. |
| `turn(degrees: number): void` | `controls.Turtle1.turn(90)` | Draai met de klok mee in graden. Gebruik een negatieve hoek voor een draai naar links. |
| `circle(x: number, y: number, radius: number, color?: string): void` | `controls.Turtle1.circle(40, 40, 20, "blue")` | Teken een gevulde cirkel met de x en y van het middelpunt, de straal en de kleur. |
| `rect(x: number, y: number, width: number, height: number, color?: string): void` | `controls.Turtle1.rect(10, 10, 60, 30, "teal")` | Teken een rechthoek met x, y, breedte, hoogte en kleur. |
| `line(x1: number, y1: number, x2: number, y2: number, color?: string): void` | `controls.Turtle1.line(0, 0, 80, 60, "purple")` | Trek een lijn van het eerste naar het tweede paar coördinaten in de gekozen kleur. |
| `write(text: string \| number \| boolean, x: number, y: number, color?: string): void` | `controls.Turtle1.write("⭐", 40, 40, "black")` | Teken tekst op x, y in de gekozen kleur. |
| `clear(): void` | `controls.Turtle1.clear()` | Wis de tekening. De pen behoudt haar positie en richting. |
| `show(): void` | `controls.Turtle1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Turtle1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Turtle1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Turtle1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Turtle1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Turtle1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Turtle1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Turtle1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Turtle1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Turtle1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-slider"></a>

## Schuifknop · `Slider1`

Kies een waarde door de schuifknop te verslepen.

`kind` · `slider`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: number` | `controls.Slider1.value = 2` | Het huidige getal. Gebruik += 1 om er één bij op te tellen. |
| `visible: boolean` | `controls.Slider1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Slider1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Slider1.kind` | Het type van dit object. |
| `x: number` | `controls.Slider1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Slider1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Slider1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Slider1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Slider1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Slider1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Slider1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Slider1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Slider1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Slider1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Slider1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Slider1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Slider1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Slider1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Slider1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Slider1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Slider1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Slider1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Slider1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Slider1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Slider1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Slider1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onSlideStart` | Bij begin van slepen | `event.value: number` |
| `onSlideEnd` | Bij einde van slepen | `event.value: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-segmented"></a>

## Segmenten · `Segmented1`

Zet enkele keuzes naast elkaar. Er kan maar één keuze actief zijn.

`kind` · `segmented`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Segmented1.value = "B"` | De gekozen optie. Gebruik de exacte tekst van een keuze. |
| `visible: boolean` | `controls.Segmented1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Segmented1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Segmented1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Segmented1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Segmented1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Segmented1.kind` | Het type van dit object. |
| `x: number` | `controls.Segmented1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Segmented1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Segmented1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Segmented1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Segmented1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Segmented1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Segmented1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Segmented1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Segmented1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Segmented1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Segmented1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Segmented1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `select(index: number): string` | `controls.Segmented1.select(0)` | Kies een optie op nummer en geef de tekst terug. De eerste is 0. Dit activeert onChange niet. |
| `show(): void` | `controls.Segmented1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Segmented1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Segmented1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Segmented1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Segmented1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Segmented1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Segmented1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Segmented1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Segmented1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Segmented1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-checkbox"></a>

## Selectievakje · `Checkbox1`

Vink een taak aan of uit.

`kind` · `checkbox`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: boolean` | `controls.Checkbox1.value = true` | Gebruik true om aan te vinken of false om uit te vinken. |
| `visible: boolean` | `controls.Checkbox1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Checkbox1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Checkbox1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Checkbox1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Checkbox1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Checkbox1.kind` | Het type van dit object. |
| `x: number` | `controls.Checkbox1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Checkbox1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Checkbox1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Checkbox1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Checkbox1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Checkbox1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Checkbox1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Checkbox1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Checkbox1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Checkbox1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Checkbox1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Checkbox1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `toggle(): boolean` | `controls.Checkbox1.toggle()` | Wissel tussen true en false en geef de nieuwe stand terug. |
| `show(): void` | `controls.Checkbox1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Checkbox1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Checkbox1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Checkbox1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Checkbox1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Checkbox1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Checkbox1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Checkbox1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Checkbox1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Checkbox1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: boolean`, `event.previousValue: boolean`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-sprite"></a>

## Sprite · `Sprite1`

Gebruik een beweegbaar symbool als spelfiguur.

`kind` · `sprite`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `text: string` | `controls.Sprite1.text = "heart.fill"` | De symboolnaam, zoals "heart.fill". |
| `visible: boolean` | `controls.Sprite1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `frame: number` | `controls.Sprite1.frame = 0` | Kies een beeld en pauzeer daar. Het eerste beeld is 0. |
| `readonly frameCount: number` | `controls.Sprite1.frameCount` | Het aantal beelden in de animatie. |
| `readonly animating: boolean` | `controls.Sprite1.animating` | Waar tijdens het afspelen van de beelden. |
| `readonly name: string` | `controls.Sprite1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Sprite1.kind` | Het type van dit object. |
| `x: number` | `controls.Sprite1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Sprite1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Sprite1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Sprite1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Sprite1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Sprite1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Sprite1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Sprite1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Sprite1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Sprite1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Sprite1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Sprite1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `play(): void` | `controls.Sprite1.play()` | Speel de beelden uit de sprite-editor in een lus af. |
| `stop(): void` | `controls.Sprite1.stop()` | Pauzeer op het huidige beeld. |
| `show(): void` | `controls.Sprite1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Sprite1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Sprite1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Sprite1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Sprite1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Sprite1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Sprite1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Sprite1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Sprite1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Sprite1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onCatch` | Bij het vangen | `event.lives: number` |
| `onMiss` | Bij missen | `event.lives: number` |
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` |
| `onChange` | Bij een ander symbool | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |
| `onFrame` | Bij elke spelstap | `event.dt: number` |
| `onCollision` | Bij aanraking van een ander onderdeel | `event.other: ControlRef` |

<a id="control-stepper"></a>

## Stappenknop · `Stepper1`

Pas een getal stap voor stap aan.

`kind` · `stepper`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: number` | `controls.Stepper1.value = 2` | De huidige stand, van −9999 tot 9999. |
| `visible: boolean` | `controls.Stepper1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Stepper1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Stepper1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Stepper1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Stepper1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Stepper1.kind` | Het type van dit object. |
| `x: number` | `controls.Stepper1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Stepper1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Stepper1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Stepper1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Stepper1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Stepper1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Stepper1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Stepper1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Stepper1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Stepper1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Stepper1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Stepper1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Stepper1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Stepper1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Stepper1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Stepper1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Stepper1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Stepper1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Stepper1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Stepper1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Stepper1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Stepper1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-sticker"></a>

## Stickers · `Sticker1`

Kies een sticker uit een rij symbolen.

`kind` · `sticker`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Sticker1.value = "B"` | De gekozen optie. Gebruik de exacte tekst van een keuze. |
| `visible: boolean` | `controls.Sticker1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Sticker1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Sticker1.kind` | Het type van dit object. |
| `x: number` | `controls.Sticker1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Sticker1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Sticker1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Sticker1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Sticker1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Sticker1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Sticker1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Sticker1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Sticker1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Sticker1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Sticker1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Sticker1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `select(index: number): string` | `controls.Sticker1.select(0)` | Kies een optie op nummer en geef de tekst terug. De eerste is 0. Dit activeert onChange niet. |
| `show(): void` | `controls.Sticker1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Sticker1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Sticker1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Sticker1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Sticker1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Sticker1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Sticker1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Sticker1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Sticker1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Sticker1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-stopwatch"></a>

## Stopwatch · `Stopwatch1`

Meet de verstreken tijd met knoppen om te starten, te pauzeren en te wissen.

`kind` · `stopwatch`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: number` | `controls.Stopwatch1.value = 2` | Verstreken seconden bij de laatste pauze of reset. |
| `visible: boolean` | `controls.Stopwatch1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Stopwatch1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Stopwatch1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Stopwatch1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Stopwatch1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Stopwatch1.kind` | Het type van dit object. |
| `x: number` | `controls.Stopwatch1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Stopwatch1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Stopwatch1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Stopwatch1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Stopwatch1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Stopwatch1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Stopwatch1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Stopwatch1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Stopwatch1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Stopwatch1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Stopwatch1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Stopwatch1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Stopwatch1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Stopwatch1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Stopwatch1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Stopwatch1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Stopwatch1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Stopwatch1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Stopwatch1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Stopwatch1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Stopwatch1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Stopwatch1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-symbol"></a>

## Symbool · `Symbol1`

Toon een ingebouwd pictogram zonder een afbeelding te importeren.

`kind` · `symbol`

| Eigenschap | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `text: string` | `controls.Symbol1.text = "heart.fill"` | De symboolnaam, zoals "heart.fill". | ✓ |
| `visible: boolean` | `controls.Symbol1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. | ✓ |
| `readonly name: string` | `controls.Symbol1.name` | De JavaScript-naam van dit object. | ✓ |
| `readonly kind: string` | `controls.Symbol1.kind` | Het type van dit object. | ✓ |
| `x: number` | `controls.Symbol1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. | — |
| `y: number` | `controls.Symbol1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. | — |
| `readonly width: number` | `controls.Symbol1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `readonly height: number` | `controls.Symbol1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `scale: number` | `controls.Symbol1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. | — |
| `rotation: number` | `controls.Symbol1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. | — |
| `opacity: number` | `controls.Symbol1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. | — |
| `backgroundColor: string` | `controls.Symbol1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". | ✓ |
| `velocityX: number` | `controls.Symbol1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. | — |
| `velocityY: number` | `controls.Symbol1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. | — |
| `gravity: number` | `controls.Symbol1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. | — |
| `restitution: number` | `controls.Symbol1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. | — |

| Methode | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `clone(): this & { removeClone(): void }` | `controls.Symbol1.clone()` | Geef een tijdelijke kopie terug. Bewaar die in een variabele en roep removeClone() aan op de kopie om ze te verwijderen. | — |
| `show(): void` | `controls.Symbol1.show()` | Toon het onderdeel opnieuw. | ✓ |
| `hide(): void` | `controls.Symbol1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Symbol1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Symbol1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Symbol1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Symbol1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. | — |
| `bounce(): Promise<void>` | `await controls.Symbol1.bounce()` | Spring omhoog en land op dezelfde plek. | — |
| `shake(): Promise<void>` | `await controls.Symbol1.shake()` | Laat dit onderdeel heen en weer wiebelen. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Symbol1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. | — |
| `inspect(): Record<string, unknown>` | `controls.Symbol1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. | ✓ |

| Gebeurtenis | Wanneer | Velden | Widget |
|---|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onChange` | Bij een ander symbool | `event.value: string`, `event.previousValue: string`, `event.source: string` | ✓ |
| `onTap` | Bij tikken | — | ✓ |
| `onDoubleTap` | Bij dubbel tikken | — | Alleen afspelen |
| `onHold` | Bij lang indrukken | — | Alleen afspelen |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onShow` | Bij zichtbaar worden | — | ✓ |
| `onHide` | Bij verbergen | — | ✓ |
| `onFrame` | Bij elke spelstap | `event.dt: number` | — |
| `onCollision` | Bij aanraking van een ander onderdeel | `event.other: ControlRef` | — |

<a id="control-tabs"></a>

## Tabbalk · `Tabs1`

Toon een tab voor elk scherm van je app. Contraption opent het gekozen scherm voor je.

`kind` · `tabs`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Tabs1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Tabs1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Tabs1.kind` | Het type van dit object. |
| `x: number` | `controls.Tabs1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Tabs1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Tabs1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Tabs1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Tabs1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Tabs1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Tabs1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Tabs1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Tabs1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Tabs1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Tabs1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Tabs1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `select(index: number): void` | `controls.Tabs1.select(0)` | Open een scherm op nummer. Het eerste scherm is 0. Alleen een keuze van de gebruiker activeert onChange. |
| `show(): void` | `controls.Tabs1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Tabs1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Tabs1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Tabs1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Tabs1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Tabs1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Tabs1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Tabs1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Tabs1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Tabs1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij het kiezen van een tab | `event.value: string`, `event.previousValue: string`, `event.source: string`, `event.index: number`, `event.previousIndex: number` |

<a id="control-table"></a>

## Tabel · `Table1`

Toon rijen uit een gegevenstabel.

`kind` · `table`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `visible: boolean` | `controls.Table1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Table1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Table1.kind` | Het type van dit object. |
| `x: number` | `controls.Table1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Table1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Table1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Table1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Table1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Table1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Table1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Table1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Table1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Table1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Table1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Table1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Table1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Table1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Table1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Table1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Table1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Table1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Table1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Table1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Table1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Table1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onRowTap` | Bij tikken op een rij | `event.row: Row`, `event.index: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-drawing"></a>

## Tekenen · `Drawing1`

Teken met je vinger of met JavaScript.

`kind` · `drawing`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `image: string \| undefined` | `controls.Drawing1.image = "photo1"` | Een tijdelijke fotoverwijzing van de camera of fotokiezer. Begint als undefined. |
| `visible: boolean` | `controls.Drawing1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `penX: number` | `controls.Drawing1.penX = 2` | Horizontale tekenpositie vanaf de linkerrand. |
| `penY: number` | `controls.Drawing1.penY = 2` | Verticale tekenpositie vanaf de bovenrand. |
| `heading: number` | `controls.Drawing1.heading = 2` | Tekenrichting in graden. Bij 0 teken je naar rechts en bij 90 omlaag. |
| `readonly name: string` | `controls.Drawing1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Drawing1.kind` | Het type van dit object. |
| `x: number` | `controls.Drawing1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Drawing1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Drawing1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Drawing1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Drawing1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Drawing1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Drawing1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Drawing1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Drawing1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Drawing1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Drawing1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Drawing1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `forward(distance: number, color?: string): void` | `controls.Drawing1.forward(30)` | Teken dit aantal punten vooruit. Je kunt als tweede argument een kleur meegeven. |
| `turn(degrees: number): void` | `controls.Drawing1.turn(90)` | Draai met de klok mee in graden. Gebruik een negatieve hoek voor een draai naar links. |
| `circle(x: number, y: number, radius: number, color?: string): void` | `controls.Drawing1.circle(40, 40, 20, "blue")` | Teken een gevulde cirkel met de x en y van het middelpunt, de straal en de kleur. |
| `rect(x: number, y: number, width: number, height: number, color?: string): void` | `controls.Drawing1.rect(10, 10, 60, 30, "teal")` | Teken een rechthoek met x, y, breedte, hoogte en kleur. |
| `line(x1: number, y1: number, x2: number, y2: number, color?: string): void` | `controls.Drawing1.line(0, 0, 80, 60, "purple")` | Trek een lijn van het eerste naar het tweede paar coördinaten in de gekozen kleur. |
| `write(text: string \| number \| boolean, x: number, y: number, color?: string): void` | `controls.Drawing1.write("⭐", 40, 40, "black")` | Teken tekst op x, y in de gekozen kleur. |
| `clear(): void` | `controls.Drawing1.clear()` | Wis de tekening. De pen behoudt haar positie en richting. |
| `share(): boolean \| null` | `controls.Drawing1.share()` | Vraag tijdens het spelen om de tekening te delen. |
| `show(): void` | `controls.Drawing1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Drawing1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Drawing1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Drawing1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Drawing1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Drawing1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Drawing1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Drawing1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Drawing1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Drawing1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |
| `onFrame` | Bij elke spelstap | `event.dt: number` |
| `onCollision` | Bij aanraking van een ander onderdeel | `event.other: ControlRef` |

<a id="control-text"></a>

## Tekst · `Text1`

Toon een bijschrift, begroeting of resultaat.

`kind` · `text`

| Eigenschap | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `text: string` | `controls.Text1.text = "Hello"` | Het opschrift. Geef een nieuwe tekst van maximaal 100 tekens op. | ✓ |
| `visible: boolean` | `controls.Text1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. | ✓ |
| `fontName: string` | `controls.Text1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. | ✓ |
| `fontSize: number` | `controls.Text1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. | ✓ |
| `readonly name: string` | `controls.Text1.name` | De JavaScript-naam van dit object. | ✓ |
| `readonly kind: string` | `controls.Text1.kind` | Het type van dit object. | ✓ |
| `x: number` | `controls.Text1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. | — |
| `y: number` | `controls.Text1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. | — |
| `readonly width: number` | `controls.Text1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `readonly height: number` | `controls.Text1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `scale: number` | `controls.Text1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. | — |
| `rotation: number` | `controls.Text1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. | — |
| `opacity: number` | `controls.Text1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. | — |
| `backgroundColor: string` | `controls.Text1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". | ✓ |
| `velocityX: number` | `controls.Text1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. | — |
| `velocityY: number` | `controls.Text1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. | — |
| `gravity: number` | `controls.Text1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. | — |
| `restitution: number` | `controls.Text1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. | — |

| Methode | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `clone(): this & { removeClone(): void }` | `controls.Text1.clone()` | Geef een tijdelijke kopie terug. Bewaar die in een variabele en roep removeClone() aan op de kopie om ze te verwijderen. | — |
| `show(): void` | `controls.Text1.show()` | Toon het onderdeel opnieuw. | ✓ |
| `hide(): void` | `controls.Text1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Text1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Text1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Text1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Text1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. | — |
| `bounce(): Promise<void>` | `await controls.Text1.bounce()` | Spring omhoog en land op dezelfde plek. | — |
| `shake(): Promise<void>` | `await controls.Text1.shake()` | Laat dit onderdeel heen en weer wiebelen. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Text1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. | — |
| `inspect(): Record<string, unknown>` | `controls.Text1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. | ✓ |

| Gebeurtenis | Wanneer | Velden | Widget |
|---|---|---|---|
| `onChange` | Bij tekstwijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` | ✓ |
| `onTap` | Bij tikken | — | ✓ |
| `onDoubleTap` | Bij dubbel tikken | — | Alleen afspelen |
| `onHold` | Bij lang indrukken | — | Alleen afspelen |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onShow` | Bij zichtbaar worden | — | ✓ |
| `onHide` | Bij verbergen | — | ✓ |

<a id="control-bubble"></a>

## Tekstballon · `Bubble1`

Geef een personage een tekstballon.

`kind` · `bubble`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Bubble1.value = "Hello"` | De tekst in de tekstballon. |
| `visible: boolean` | `controls.Bubble1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Bubble1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Bubble1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Bubble1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Bubble1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Bubble1.kind` | Het type van dit object. |
| `x: number` | `controls.Bubble1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Bubble1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Bubble1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Bubble1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Bubble1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Bubble1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Bubble1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Bubble1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Bubble1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Bubble1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Bubble1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Bubble1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Bubble1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Bubble1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Bubble1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Bubble1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Bubble1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Bubble1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Bubble1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Bubble1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Bubble1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Bubble1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | Bij tikken | — |
| `onDoubleTap` | Bij dubbel tikken | — |
| `onHold` | Bij lang indrukken | — |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-timer"></a>

## Timer · `Timer1`

Tel af vanaf een duur in seconden.

`kind` · `timer`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `duration: number` | `controls.Timer1.duration = 2` | Duur in hele seconden. Een waarde van 1 tot 86400 zet de timer terug. |
| `readonly remaining: number` | `controls.Timer1.remaining` | Resterende seconden, naar boven afgerond. |
| `readonly running: boolean` | `controls.Timer1.running` | True zolang de timer loopt. |
| `readonly name: string` | `controls.Timer1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Timer1.kind` | Het type van dit object. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `start(): void` | `controls.Timer1.start()` | Start de timer of laat hem verder lopen. |
| `pause(): void` | `controls.Timer1.pause()` | Pauzeer en bewaar de resterende tijd. |
| `reset(): void` | `controls.Timer1.reset()` | Stop en ga terug naar het begin. |
| `toggle(): void` | `controls.Timer1.toggle()` | Pauzeer een lopende timer of start een stilstaande timer. |
| `inspect(): Record<string, unknown>` | `controls.Timer1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onFinish` | Bij afloop | — |
| `onTick` | Elke seconde | — |
| `onStart` | Bij starten | — |
| `onPause` | Bij pauzeren | — |
| `onReset` | Bij opnieuw instellen | — |

<a id="control-video"></a>

## Video · `Video1`

Kies een film uit Bestanden en speel die af op het canvas.

`kind` · `video`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.Video1.value = "Hello"` | De gekozen bestandsnaam. Kies een ander bestand in de speler. |
| `visible: boolean` | `controls.Video1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `readonly name: string` | `controls.Video1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Video1.kind` | Het type van dit object. |
| `x: number` | `controls.Video1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Video1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Video1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Video1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Video1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Video1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Video1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Video1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Video1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Video1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Video1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Video1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Video1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Video1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Video1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Video1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Video1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Video1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Video1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Video1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Video1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Video1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-progress"></a>

## Voortgang · `Progress1`

Toon hoe dicht een waarde bij het maximum komt.

`kind` · `progress`

| Eigenschap | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `value: number` | `controls.Progress1.value = 2` | Het huidige getal. Gebruik += 1 om er één bij op te tellen. | ✓ |
| `visible: boolean` | `controls.Progress1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. | ✓ |
| `readonly name: string` | `controls.Progress1.name` | De JavaScript-naam van dit object. | ✓ |
| `readonly kind: string` | `controls.Progress1.kind` | Het type van dit object. | ✓ |
| `x: number` | `controls.Progress1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. | — |
| `y: number` | `controls.Progress1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. | — |
| `readonly width: number` | `controls.Progress1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `readonly height: number` | `controls.Progress1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `scale: number` | `controls.Progress1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. | — |
| `rotation: number` | `controls.Progress1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. | — |
| `opacity: number` | `controls.Progress1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. | — |
| `backgroundColor: string` | `controls.Progress1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". | ✓ |
| `velocityX: number` | `controls.Progress1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. | — |
| `velocityY: number` | `controls.Progress1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. | — |
| `gravity: number` | `controls.Progress1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. | — |
| `restitution: number` | `controls.Progress1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. | — |

| Methode | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `show(): void` | `controls.Progress1.show()` | Toon het onderdeel opnieuw. | ✓ |
| `hide(): void` | `controls.Progress1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Progress1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Progress1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Progress1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Progress1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. | — |
| `bounce(): Promise<void>` | `await controls.Progress1.bounce()` | Spring omhoog en land op dezelfde plek. | — |
| `shake(): Promise<void>` | `await controls.Progress1.shake()` | Laat dit onderdeel heen en weer wiebelen. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Progress1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. | — |
| `inspect(): Record<string, unknown>` | `controls.Progress1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. | ✓ |

| Gebeurtenis | Wanneer | Velden | Widget |
|---|---|---|---|
| `onChange` | Bij een andere waarde | `event.value: number`, `event.previousValue: number`, `event.source: string` | ✓ |
| `onFull` | Als de meter vol is | `event.value: number` | ✓ |
| `onEmpty` | Als de meter leeg is | `event.value: number` | ✓ |
| `onTap` | Bij tikken | — | ✓ |
| `onDoubleTap` | Bij dubbel tikken | — | Alleen afspelen |
| `onHold` | Bij lang indrukken | — | Alleen afspelen |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onShow` | Bij zichtbaar worden | — | ✓ |
| `onHide` | Bij verbergen | — | ✓ |

<a id="control-shape"></a>

## Vorm · `Shape1`

Teken een gekleurde vorm of maak een doelwit.

`kind` · `shape`

| Eigenschap | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `visible: boolean` | `controls.Shape1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. | ✓ |
| `readonly name: string` | `controls.Shape1.name` | De JavaScript-naam van dit object. | ✓ |
| `readonly kind: string` | `controls.Shape1.kind` | Het type van dit object. | ✓ |
| `x: number` | `controls.Shape1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. | — |
| `y: number` | `controls.Shape1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. | — |
| `readonly width: number` | `controls.Shape1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `readonly height: number` | `controls.Shape1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. | — |
| `scale: number` | `controls.Shape1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. | — |
| `rotation: number` | `controls.Shape1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. | — |
| `opacity: number` | `controls.Shape1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. | — |
| `backgroundColor: string` | `controls.Shape1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". | ✓ |
| `velocityX: number` | `controls.Shape1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. | — |
| `velocityY: number` | `controls.Shape1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. | — |
| `gravity: number` | `controls.Shape1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. | — |
| `restitution: number` | `controls.Shape1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. | — |

| Methode | Voorbeeld | Beschrijving | Widget |
|---|---|---|---|
| `clone(): this & { removeClone(): void }` | `controls.Shape1.clone()` | Geef een tijdelijke kopie terug. Bewaar die in een variabele en roep removeClone() aan op de kopie om ze te verwijderen. | — |
| `show(): void` | `controls.Shape1.show()` | Toon het onderdeel opnieuw. | ✓ |
| `hide(): void` | `controls.Shape1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Shape1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Shape1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Shape1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Shape1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. | — |
| `bounce(): Promise<void>` | `await controls.Shape1.bounce()` | Spring omhoog en land op dezelfde plek. | — |
| `shake(): Promise<void>` | `await controls.Shape1.shake()` | Laat dit onderdeel heen en weer wiebelen. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Shape1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. | — |
| `inspect(): Record<string, unknown>` | `controls.Shape1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. | ✓ |

| Gebeurtenis | Wanneer | Velden | Widget |
|---|---|---|---|
| `onDrag` | Tijdens slepen (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onTap` | Bij tikken | — | ✓ |
| `onDoubleTap` | Bij dubbel tikken | — | Alleen afspelen |
| `onHold` | Bij lang indrukken | — | Alleen afspelen |
| `onTouch` | Bij aanraken (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onRelease` | Bij loslaten (x, y) | `event.x: number`, `event.y: number` | Alleen afspelen |
| `onShow` | Bij zichtbaar worden | — | ✓ |
| `onHide` | Bij verbergen | — | ✓ |
| `onFrame` | Bij elke spelstap | `event.dt: number` | — |
| `onCollision` | Bij aanraking van een ander onderdeel | `event.other: ControlRef` | — |

<a id="control-random"></a>

## Willekeurig getal · `Random1`

Kies een willekeurig geheel getal van **1** tot **100**.

`kind` · `random`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: number` | `controls.Random1.value = 2` | De laatste trekking, van 1 tot 100. Begint bij 0. |
| `visible: boolean` | `controls.Random1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.Random1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.Random1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.Random1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.Random1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.Random1.kind` | Het type van dit object. |
| `x: number` | `controls.Random1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.Random1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.Random1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.Random1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.Random1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.Random1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.Random1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.Random1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.Random1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.Random1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.Random1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.Random1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `show(): void` | `controls.Random1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.Random1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.Random1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Random1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Random1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Random1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.Random1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.Random1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Random1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.Random1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |

<a id="control-searchlist"></a>

## Zoeklijst · `SearchList1`

Filter een lijst terwijl je typt.

`kind` · `searchList`

**Alleen mini-app**

| Eigenschap | Voorbeeld | Beschrijving |
|---|---|---|
| `value: string` | `controls.SearchList1.value = "B"` | De gekozen optie. Gebruik de exacte tekst van een keuze. |
| `visible: boolean` | `controls.SearchList1.visible = false` | Gebruik false om dit onderdeel te verbergen of true om het te tonen. |
| `fontName: string` | `controls.SearchList1.fontName = "Georgia-Bold"` | Lettertypenaam uit Uiterlijk. Gebruik een lege tekenreeks voor Afgerond. |
| `fontSize: number` | `controls.SearchList1.fontSize = 22` | Grootte in canvaspunten van 6 tot 144. Gebruik 0 voor de automatische grootte. |
| `labelColor: string` | `controls.SearchList1.labelColor = "#173152"` | Labelkleur als naam of hexcode. Gebruik een lege tekenreeks voor automatisch contrast. |
| `readonly name: string` | `controls.SearchList1.name` | De JavaScript-naam van dit object. |
| `readonly kind: string` | `controls.SearchList1.kind` | Het type van dit object. |
| `x: number` | `controls.SearchList1.x = 2` | Linkerrand in canvaspunten. Verhoog om naar rechts te gaan. |
| `y: number` | `controls.SearchList1.y = 2` | Bovenrand in canvaspunten. Verhoog om omlaag te gaan. |
| `readonly width: number` | `controls.SearchList1.width` | Breedte vóór het schalen. Pas die aan bij grootte en positie. |
| `readonly height: number` | `controls.SearchList1.height` | Hoogte vóór het schalen. Pas die aan bij grootte en positie. |
| `scale: number` | `controls.SearchList1.scale = 2` | Gebruik 1 voor de oorspronkelijke grootte of 2 voor dubbel zo groot. Bereik van 0.01 tot 12. |
| `rotation: number` | `controls.SearchList1.rotation = 2` | Draai met de klok mee in graden. Probeer 90 voor een kwartslag. |
| `opacity: number` | `controls.SearchList1.opacity = 0.5` | Gebruik 0 voor doorzichtig, 0.5 voor halfdoorzichtig of 1 voor ondoorzichtig. |
| `backgroundColor: string` | `controls.SearchList1.backgroundColor = "#6844E7"` | Een kleurnaam of hexcode, zoals "blue" of "#6844E7". |
| `velocityX: number` | `controls.SearchList1.velocityX = 2` | Horizontale snelheid in punten per seconde. Negatief gaat naar links. |
| `velocityY: number` | `controls.SearchList1.velocityY = 2` | Verticale snelheid in punten per seconde. Negatief gaat omhoog. |
| `gravity: number` | `controls.SearchList1.gravity = 2` | Hoeveel de snelheid naar beneden elke seconde toeneemt. |
| `restitution: number` | `controls.SearchList1.restitution = 0.5` | Terugkaatsing aan de rand. Gebruik 0 om te stoppen of 1 om de snelheid te behouden. |

| Methode | Voorbeeld | Beschrijving |
|---|---|---|
| `select(index: number): string` | `controls.SearchList1.select(0)` | Kies een optie op nummer en geef de tekst terug. De eerste is 0. Dit activeert onChange niet. |
| `show(): void` | `controls.SearchList1.show()` | Toon het onderdeel opnieuw. |
| `hide(): void` | `controls.SearchList1.hide()` | Verberg het onderdeel tot een andere gebeurtenis het weer toont. |
| `moveTo(x: number, y: number): void` | `controls.SearchList1.moveTo(40, 80)` | Zet de linkerbovenhoek op x, y op het canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.SearchList1.moveBy(20, 0)` | Verplaats horizontaal en verticaal. Negatieve waarden gaan naar links of omhoog. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.SearchList1.animate({x: 100, duration: 500})` | Ga geleidelijk naar een nieuwe positie, schaal of dekking. De duur is in milliseconden. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.SearchList1.spin(500)` | Draai één keer met de klok mee in het opgegeven aantal milliseconden. |
| `bounce(): Promise<void>` | `await controls.SearchList1.bounce()` | Spring omhoog en land op dezelfde plek. |
| `shake(): Promise<void>` | `await controls.SearchList1.shake()` | Laat dit onderdeel heen en weer wiebelen. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.SearchList1.fadeIn(450)` | Laat het onderdeel geleidelijk verschijnen in dit aantal milliseconden. |
| `inspect(): Record<string, unknown>` | `controls.SearchList1.inspect()` | Lees de huidige eigenschappen. Bij tabellen zie je het aantal rijen. |

| Gebeurtenis | Wanneer | Velden |
|---|---|---|
| `onChange` | Bij wijziging | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | Bij zichtbaar worden | — |
| `onHide` | Bij verbergen | — |
