# Contraption · Control reference

Generated from the Swift API registry. [Dutch](API.nl.md) · [TypeScript](Contraption.d.ts)

Examples use default names. Replace them with your own. The tables describe unlinked controls. Links can make a value read-only. For custom controls, the editor also shows your own members.

Mini app styles reset when Play stops. Home Screen taps save widget styles until you change or reset them. Use `0` for automatic font size and `""` to reset a font or label color.

Every handler receives `event`. The `event.name` field identifies the event. In TypeScript, use the control’s `kind` and event name, for example `Contraption.App.Handler<"checkbox", "onChange">`.

[Audio](#control-audio) · [Brush](#control-brush) · [Button](#control-button) · [Calculation](#control-calculation) · [Calendar](#control-calendar) · [Camera](#control-camera) · [Canvas](#control-canvas) · [Chart](#control-chart) · [Checkbox](#control-checkbox) · [Clock](#control-clock) · [Color picker](#control-colorpicker) · [Custom control](#control-custom) · [D-pad](#control-dpad) · [Data Table](#control-datatable) · [Date picker](#control-datepicker) · [Dice](#control-dice) · [Drawing](#control-drawing) · [Dropdown](#control-dropdown) · [Emoji](#control-emoji) · [Grid](#control-grid) · [Image](#control-image) · [Input](#control-input) · [Joystick](#control-joystick) · [Keyboard](#control-keyboard) · [List](#control-list) · [Map](#control-map) · [micro:bit](#control-microbit) · [Navigation bar](#control-navigation) · [Network](#control-network) · [Number](#control-number) · [Particles](#control-particles) · [Physics body](#control-ball) · [Pop-up](#control-popup) · [Progress](#control-progress) · [Random number](#control-random) · [Recorder](#control-recorder) · [Ring](#control-ring) · [Searchable list](#control-searchlist) · [Segments](#control-segmented) · [Shape](#control-shape) · [Sheet](#control-sheet) · [Slider](#control-slider) · [Sound](#control-sound) · [Speech bubble](#control-bubble) · [Sprite](#control-sprite) · [Stepper](#control-stepper) · [Stickers](#control-sticker) · [Stopwatch](#control-stopwatch) · [Symbol](#control-symbol) · [Tab bar](#control-tabs) · [Table](#control-table) · [Text](#control-text) · [Timer](#control-timer) · [Toggle](#control-toggle) · [Turtle](#control-turtle) · [Video](#control-video)

In `onChange(event)` compare `event.value` and `event.previousValue`. `event.source` is `user`, `code` or `system`. Editable controls notify on user edits. A script can set an input without calling its handler. Displays notify once per action when their displayed value changes.

## Global functions and objects

TypeScript uses `Contraption.App.Globals` or `Contraption.Widget.Globals`. Use `app.open(screens.Home)` with your screen’s JavaScript name. Services can return `null` when canceled.

| Signature | Example | Description | Widget |
|---|---|---|---|
| `vars: Row` | `vars` | Read or update project variables by name, for example vars.score. | ✓ |
| `controls: DefaultControls` | `controls` | Find a control by its JavaScript name, for example controls.Button1. | ✓ |
| `language: string` | `language` | The current language code, en or nl. | ✓ |
| `alert(message?: unknown): void` | `alert("Hello!")` | Show a message in Play. | ✓ |
| `confirm(message?: unknown): boolean` | `confirm("Continue?")` | Ask a yes or no question in Play. | ✓ |
| `prompt(message?: unknown, initial?: string): string \| null` | `prompt("Name?")` | Ask for text in Play. Cancel returns null. | ✓ |
| `random(min: number, max: number): number` | `random(1, 10)` | Pick a whole number including both endpoints. | ✓ |
| `randomColor(): string` | `randomColor()` | Pick a random hex color. | ✓ |
| `console.log(...values: unknown[]): void` | `console.log("Hello!")` | Print values in the console. | ✓ |
| `math.evaluate(expression: string, digits?: number): number` | `math.evaluate("2 + 3")` | Calculate an expression with optional decimal precision. | ✓ |
| `screens: Readonly<Record<string, Screen>>` | `screens` | Find a screen by name. Open it with app.open(screens.Home). | — |
| `breakpoint(watch?: Record<string, unknown>): void` | `breakpoint()` | Pause Play and inspect values. | — |
| `celebrate(): void` | `celebrate()` | Show confetti. | — |
| `wait(milliseconds: number): Promise<void>` | `await wait(500)` | Pause this handler for up to 60,000 milliseconds. | — |
| `app.screen: Screen` | `app.screen` | The screen currently on display. | — |
| `app.name: string` | `app.name` | The name of the app object. | — |
| `app.kind: string` | `app.kind` | The object type, app. | — |
| `app.inspect(): Record<string, unknown>` | `app.inspect()` | Read a snapshot of the app. | — |
| `app.open(target: Screen \| number, params?: Row): void` | `app.open(0)` | Open a screen by reference or zero-based index. Read parameters in event.params. | — |
| `storage.get(key: string, fallback?: unknown): unknown` | `storage.get("score", 0)` | Read saved JSON or return the fallback, which defaults to null. | — |
| `storage.set(key: string, value: unknown): void` | `storage.set("score", 10)` | Save JSON in this project. All keys together can use 16 KB. | — |
| `storage.remove(key: string): void` | `storage.remove("score")` | Delete a saved value. | — |
| `device.playTone(note?: number, milliseconds?: number): Promise<void>` | `await device.playTone(0, 300)` | Play a note from −12 to 24. Use await to play notes in sequence. | — |
| `device.vibrate(): void` | `device.vibrate()` | Request haptic feedback on supported devices. | — |
| `device.locate(): Promise<Position \| null>` | `await device.locate()` | Request one GPS reading from a tap, double tap or long press. Available in `onTap`, `onHold`, `onDoubleTap`. | — |
| `device.motion(): Promise<Motion \| null>` | `await device.motion()` | Read motion once from a tap, double tap or long press. Available in `onTap`, `onHold`, `onDoubleTap`. | — |
| `device.speak(text: string, language?: string): Promise<boolean \| null>` | `await device.speak("Hello!")` | Read text aloud, optionally using a language such as nl-BE. | — |
| `device.listen(seconds?: number): Promise<string \| null>` | `await device.listen(3)` | Turn speech into text. | — |
| `device.takePhoto(): Promise<string \| null>` | `await device.takePhoto()` | Take a photo and return its image ID. | — |
| `device.scan(): Promise<string \| null>` | `await device.scan()` | Read a barcode or QR code. | — |
| `device.battery(): Promise<number \| null>` | `await device.battery()` | Read battery charge as a percentage. | — |
| `device.flashlight(enabled?: boolean): Promise<boolean \| null>` | `await device.flashlight(true)` | Turn the flashlight on or off. | — |
| `device.heading(): Promise<number \| null>` | `await device.heading()` | Read magnetic heading once in degrees. | — |
| `device.watchMotion(): Promise<boolean \| null>` | `await device.watchMotion()` | Send tilt and shake events to the active screen. | — |
| `device.stopMotion(): Promise<boolean \| null>` | `await device.stopMotion()` | Stop tilt and shake events. | — |
| `device.watchHeading(): Promise<boolean \| null>` | `await device.watchHeading()` | Send onHeading events to the active screen. | — |
| `device.stopHeading(): Promise<boolean \| null>` | `await device.stopHeading()` | Stop compass updates. GPS continues independently. | — |
| `device.listenLevel(seconds?: number): Promise<number \| null>` | `await device.listenLevel()` | Read relative microphone volume. | — |
| `device.record(seconds?: number): Promise<string \| null>` | `await device.record(3)` | Record up to 60 seconds of sound. | — |
| `device.playRecording(): Promise<boolean \| null>` | `await device.playRecording()` | Play the most recent recording. | — |
| `location.watch(): Promise<boolean \| null>` | `await location.watch()` | Send onPosition events to the active screen. | — |
| `location.stop(): Promise<boolean \| null>` | `await location.stop()` | Stop GPS updates. The compass continues independently. | — |
| `ai.ask(question: string): Promise<string \| null>` | `await ai.ask("Why is the sky blue?")` | Ask the on-device model a question. | — |
| `ai.translate(text: string, language: string): Promise<string \| null>` | `await ai.translate("Hello", "Dutch")` | Translate text into the requested language. | — |
| `ai.summarize(text: string): Promise<string \| null>` | `await ai.summarize("One day…")` | Summarize text. | — |
| `ai.classify(text: string, categories: string): Promise<string \| null>` | `await ai.classify("Pear", "fruit or vegetable")` | Choose a category for some text. | — |
| `ai.extract(text: string, fields: string): Promise<Record<string, unknown> \| null>` | `await ai.extract("Buddy is 7", "name, age")` | Extract named fields from text as JSON. | — |
| `ai.describe(image: string): Promise<string \| null>` | `await ai.describe("sample")` | Identify objects using an image ID from photos.pick(). | — |
| `ai.readText(image: string): Promise<string \| null>` | `await ai.readText("sample")` | Read text in an image using its image ID. | — |
| `photos.pick(): Promise<string \| null>` | `await photos.pick()` | Choose a photo and return its image ID. | — |
| `files.pick(): Promise<string \| null>` | `await files.pick()` | Read a UTF-8 text file of up to 32 KB. | — |
| `calendar.addEvent(title: string, start: string): Promise<boolean \| null>` | `await calendar.addEvent("Party", "2030-01-01T12:00:00Z")` | Add a one-hour event starting at an ISO 8601 timestamp. | — |
| `notifications.schedule(message: string, seconds?: number): Promise<boolean \| null>` | `await notifications.schedule("Hello!", 60)` | Schedule a notification after a delay in seconds. | — |
| `clipboard.copy(text: string): Promise<boolean \| null>` | `await clipboard.copy("Hello!")` | Copy text to the clipboard. | — |
| `share(value: string): Promise<boolean \| null>` | `await share("Hello!")` | Open the share sheet for text or an image ID. | — |
| `openURL(url: string): Promise<boolean \| null>` | `await openURL("https://example.com")` | Ask to open a link. | — |
| `projects.send(project: string, message: string): Promise<boolean \| null>` | `await projects.send("Buddy", "Hi!")` | Send a message to another project on this iPad. | — |
| `projects.receive(): Promise<InboxMessage \| null>` | `await projects.receive()` | Read the next message or null if the inbox is empty. | — |
| `nearby.join(room: string): Promise<string \| null>` | `await nearby.join("campfire")` | Join a nearby room and return your device name. | — |
| `nearby.send(message: string): Promise<boolean \| null>` | `await nearby.send("Hi!")` | Send a message to your room. | — |
| `nearby.leave(): Promise<boolean \| null>` | `await nearby.leave()` | Leave the room. | — |
| `nearby.sendRecording(): Promise<boolean \| null>` | `await nearby.sendRecording()` | Send your recording to the room. | — |
| `nearby.playRecording(): Promise<boolean \| null>` | `await nearby.playRecording()` | Play the last recording you received. | — |
| `socket.connect(url: string): Promise<boolean \| null>` | `await socket.connect("wss://example.com")` | Open a secure WebSocket connection. | — |
| `socket.send(message: string): Promise<boolean \| null>` | `await socket.send("Hi!")` | Send text through the WebSocket. | — |
| `socket.close(): Promise<boolean \| null>` | `await socket.close()` | Close the WebSocket. | — |
| `mqtt.connect(url: string): Promise<boolean \| null>` | `await mqtt.connect("wss://example.com/mqtt")` | Connect to an MQTT broker over WebSocket. | — |
| `mqtt.subscribe(topic: string): Promise<boolean \| null>` | `await mqtt.subscribe("hello")` | Listen to an MQTT topic. | — |
| `mqtt.publish(topic: string, message: string): Promise<boolean \| null>` | `await mqtt.publish("hello", "Hi!")` | Publish a message on a topic. | — |
| `mqtt.close(): Promise<boolean \| null>` | `await mqtt.close()` | Disconnect from MQTT. | — |
| `bluetooth.connect(service: string, characteristic: string): Promise<string \| null>` | `await bluetooth.connect("6E400001-B5A3-F393-E0A9-E50E24DCCA9E", "6E400002-B5A3-F393-E0A9-E50E24DCCA9E")` | Connect using service and characteristic UUIDs. | — |
| `bluetooth.write(text: string): Promise<boolean \| null>` | `await bluetooth.write("Hi!")` | Send text to the connected device. | — |
| `bluetooth.disconnect(): Promise<boolean \| null>` | `await bluetooth.disconnect()` | Disconnect the Bluetooth device. | — |
| `microbit.connect(): Promise<string \| null>` | `await microbit.connect()` | Connect to custom micro:bit UART firmware. | — |
| `microbit.send(text: string): Promise<boolean \| null>` | `await microbit.send("Hi!")` | Send text to the micro:bit via UART. | — |
| `microbit.disconnect(): Promise<boolean \| null>` | `await microbit.disconnect()` | Disconnect the micro:bit. | — |

## App events

| Event | When | Fields |
|---|---|---|
| `onStart` | When app starts | — |
| `onResume` | When app resumes | — |

## Screen events

| Event | When | Fields |
|---|---|---|
| `onOpen` | When screen opens | `event.params: Row` |
| `onAppear` | When screen appears | `event.params: Row` |
| `onDisappear` | When screen disappears | — |
| `onGamepad` | When gamepad changes | `event.button: string`, `event.value: number` |
| `onShake` | When shaken | — |
| `onTilt` | When tilted | `event.x: number`, `event.y: number`, `event.z: number`, `event.screenX: number`, `event.screenY: number` |
| `onPosition` | When position changes | `event.latitude: number`, `event.longitude: number`, `event.accuracy: number` |
| `onHeading` | When heading changes | `event.degrees: number` |
| `onMessage` | When a message arrives | `event.message: string`, `event.sender: string` |

<a id="control-audio"></a>

## Audio · `Audio1`

Play an audio file with play and pause buttons.

`kind` · `audio`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Audio1.value = "Hello"` | The selected file name. Change the file using the player. |
| `visible: boolean` | `controls.Audio1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Audio1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Audio1.kind` | The type of this object. |
| `x: number` | `controls.Audio1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Audio1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Audio1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Audio1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Audio1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Audio1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Audio1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Audio1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Audio1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Audio1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Audio1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Audio1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Audio1.show()` | Show the control again. |
| `hide(): void` | `controls.Audio1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Audio1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Audio1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Audio1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Audio1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Audio1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Audio1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Audio1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Audio1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-brush"></a>

## Brush · `Brush1`

Choose a color for drawing commands.

`kind` · `brush`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Brush1.value = "#00CC88"` | Selected color as a hex code, such as "#FF8400". |
| `visible: boolean` | `controls.Brush1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Brush1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Brush1.kind` | The type of this object. |
| `x: number` | `controls.Brush1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Brush1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Brush1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Brush1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Brush1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Brush1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Brush1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Brush1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Brush1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Brush1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Brush1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Brush1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Brush1.show()` | Show the control again. |
| `hide(): void` | `controls.Brush1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Brush1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Brush1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Brush1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Brush1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Brush1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Brush1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Brush1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Brush1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-button"></a>

## Button · `Button1`

Run code when someone presses a button.

`kind` · `button`

| Property | Example | Description | Widget |
|---|---|---|---|
| `text: string` | `controls.Button1.text = "Hello"` | The caption. Set it to a new message of up to 100 characters. | ✓ |
| `visible: boolean` | `controls.Button1.visible = false` | Set to false to hide this control or true to show it. | ✓ |
| `fontName: string` | `controls.Button1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. | ✓ |
| `fontSize: number` | `controls.Button1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. | ✓ |
| `labelColor: string` | `controls.Button1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. | ✓ |
| `readonly name: string` | `controls.Button1.name` | The JavaScript name of this object. | ✓ |
| `readonly kind: string` | `controls.Button1.kind` | The type of this object. | ✓ |
| `x: number` | `controls.Button1.x = 2` | Left edge in canvas points. Increase to move right. | — |
| `y: number` | `controls.Button1.y = 2` | Top edge in canvas points. Increase to move down. | — |
| `readonly width: number` | `controls.Button1.width` | Width before scaling. Set it in Size & position. | — |
| `readonly height: number` | `controls.Button1.height` | Height before scaling. Set it in Size & position. | — |
| `scale: number` | `controls.Button1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. | — |
| `rotation: number` | `controls.Button1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. | — |
| `opacity: number` | `controls.Button1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. | — |
| `backgroundColor: string` | `controls.Button1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". | ✓ |
| `velocityX: number` | `controls.Button1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. | — |
| `velocityY: number` | `controls.Button1.velocityY = 2` | Vertical speed in points per second. Negative moves up. | — |
| `gravity: number` | `controls.Button1.gravity = 2` | How much downward speed increases each second. | — |
| `restitution: number` | `controls.Button1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. | — |

| Method | Example | Description | Widget |
|---|---|---|---|
| `show(): void` | `controls.Button1.show()` | Show the control again. | ✓ |
| `hide(): void` | `controls.Button1.hide()` | Hide the control until another event shows it. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Button1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Button1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Button1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Button1.spin(500)` | Turn once clockwise in the given number of milliseconds. | — |
| `bounce(): Promise<void>` | `await controls.Button1.bounce()` | Hop up and land back in the same place. | — |
| `shake(): Promise<void>` | `await controls.Button1.shake()` | Wiggle this control from side to side. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Button1.fadeIn(450)` | Show the control gradually over this many milliseconds. | — |
| `inspect(): Record<string, unknown>` | `controls.Button1.inspect()` | Read a snapshot of the properties. Tables show the row count. | ✓ |

| Event | When | Fields | Widget |
|---|---|---|---|
| `onTap` | When tapped | — | ✓ |
| `onChange` | When text changes | `event.value: string`, `event.previousValue: string`, `event.source: string` | ✓ |
| `onDoubleTap` | When double-tapped | — | Play only |
| `onHold` | When long-pressed | — | Play only |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onShow` | When shown | — | ✓ |
| `onHide` | When hidden | — | ✓ |

<a id="control-calculation"></a>

## Calculation · `Calculation1`

Calculate an expression using buttons as keys.

`kind` · `calculation`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: number` | `controls.Calculation1.value = 2` | The current number. Use += 1 to increase it by one. |
| `readonly name: string` | `controls.Calculation1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Calculation1.kind` | The type of this object. |

| Method | Example | Description |
|---|---|---|
| `key(): void` | `controls.Calculation1.key()` | Send a button’s caption as a calculator key from its tap event. Available in `onTap`, `onHold`, `onDoubleTap`, `onTouch`, `onRelease`. |
| `inspect(): Record<string, unknown>` | `controls.Calculation1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onResult` | When calculated | `event.value: number` |
| `onChange` | When the expression changes | `event.value: string`, `event.previousValue: string`, `event.source: string` |

<a id="control-calendar"></a>

## Calendar · `Calendar1`

Show a whole month and let someone choose a day.

`kind` · `calendar`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Calendar1.value = "2026-03-01"` | Read or set the selected date as YYYY-MM-DD, for example 2028-02-29. |
| `visible: boolean` | `controls.Calendar1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Calendar1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Calendar1.kind` | The type of this object. |
| `x: number` | `controls.Calendar1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Calendar1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Calendar1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Calendar1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Calendar1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Calendar1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Calendar1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Calendar1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Calendar1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Calendar1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Calendar1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Calendar1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Calendar1.show()` | Show the control again. |
| `hide(): void` | `controls.Calendar1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Calendar1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Calendar1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Calendar1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Calendar1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Calendar1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Calendar1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Calendar1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Calendar1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-camera"></a>

## Camera · `Camera1`

Take a photo during Play.

`kind` · `camera`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Camera1.value = "Hello"` | Temporary reference to the captured photo. Assign it to an image control’s image property. |
| `visible: boolean` | `controls.Camera1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Camera1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Camera1.kind` | The type of this object. |
| `x: number` | `controls.Camera1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Camera1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Camera1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Camera1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Camera1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Camera1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Camera1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Camera1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Camera1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Camera1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Camera1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Camera1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Camera1.show()` | Show the control again. |
| `hide(): void` | `controls.Camera1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Camera1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Camera1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Camera1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Camera1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Camera1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Camera1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Camera1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Camera1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-canvas"></a>

## Canvas · `Canvas1`

Build a catching game with a moving player and falling objects.

`kind` · `canvas`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `readonly running: boolean` | `controls.Canvas1.running` | True while the game is running. |
| `visible: boolean` | `controls.Canvas1.visible = false` | Set to false to hide this control or true to show it. |
| `penX: number` | `controls.Canvas1.penX = 2` | Horizontal drawing position, measured from the left. |
| `penY: number` | `controls.Canvas1.penY = 2` | Vertical drawing position, measured from the top. |
| `heading: number` | `controls.Canvas1.heading = 2` | Drawing direction in degrees. 0 points right and 90 points down. |
| `readonly name: string` | `controls.Canvas1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Canvas1.kind` | The type of this object. |
| `x: number` | `controls.Canvas1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Canvas1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Canvas1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Canvas1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Canvas1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Canvas1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Canvas1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Canvas1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Canvas1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Canvas1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Canvas1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Canvas1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `toggleGame(): void` | `controls.Canvas1.toggleGame()` | Start or pause the game. Try it from a button tap, screen open or submit. Available in `onGamepad`, `onButtonA`, `onButtonB`, `onTap`, `onOpen`, `onSubmit`, `onHold`, `onDoubleTap`, `onTouch`, `onRelease`, `onCheck`, `onUncheck`, `onSlideEnd`, `onRowTap`, `onBarTap`. |
| `forward(distance: number, color?: string): void` | `controls.Canvas1.forward(30)` | Draw forward by this many points. Add a color as a second argument if you like. |
| `turn(degrees: number): void` | `controls.Canvas1.turn(90)` | Turn clockwise in degrees. Use a negative angle to turn left. |
| `circle(x: number, y: number, radius: number, color?: string): void` | `controls.Canvas1.circle(40, 40, 20, "blue")` | Draw a filled circle using center x, center y, radius and color. |
| `rect(x: number, y: number, width: number, height: number, color?: string): void` | `controls.Canvas1.rect(10, 10, 60, 30, "teal")` | Draw a rectangle with x, y, width, height and color. |
| `line(x1: number, y1: number, x2: number, y2: number, color?: string): void` | `controls.Canvas1.line(0, 0, 80, 60, "purple")` | Draw from the first x, y pair to the second in the chosen color. |
| `write(text: string \| number \| boolean, x: number, y: number, color?: string): void` | `controls.Canvas1.write("⭐", 40, 40, "black")` | Draw text at x, y in the chosen color. |
| `clear(): void` | `controls.Canvas1.clear()` | Erase the drawing. The pen keeps its position and direction. |
| `show(): void` | `controls.Canvas1.show()` | Show the control again. |
| `hide(): void` | `controls.Canvas1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Canvas1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Canvas1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Canvas1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Canvas1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Canvas1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Canvas1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Canvas1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Canvas1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onCatch` | When caught | `event.lives: number` |
| `onMiss` | When missed | `event.lives: number` |
| `onGameOver` | When the game ends | `event.lives: number` |
| `onStart` | When started | — |
| `onPause` | When paused | — |
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |
| `onFrame` | Each game tick | `event.dt: number` |
| `onCollision` | When touching another control | `event.other: ControlRef` |

<a id="control-chart"></a>

## Chart · `Chart1`

Compare totals with a bar chart.

`kind` · `chart`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Chart1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Chart1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Chart1.kind` | The type of this object. |
| `x: number` | `controls.Chart1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Chart1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Chart1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Chart1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Chart1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Chart1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Chart1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Chart1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Chart1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Chart1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Chart1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Chart1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Chart1.show()` | Show the control again. |
| `hide(): void` | `controls.Chart1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Chart1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Chart1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Chart1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Chart1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Chart1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Chart1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Chart1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Chart1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onBarTap` | When a bar is tapped | `event.group: string`, `event.value: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-checkbox"></a>

## Checkbox · `Checkbox1`

Mark a task as done or undone.

`kind` · `checkbox`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: boolean` | `controls.Checkbox1.value = true` | Set to true to check the box or false to clear it. |
| `visible: boolean` | `controls.Checkbox1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Checkbox1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Checkbox1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Checkbox1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Checkbox1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Checkbox1.kind` | The type of this object. |
| `x: number` | `controls.Checkbox1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Checkbox1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Checkbox1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Checkbox1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Checkbox1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Checkbox1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Checkbox1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Checkbox1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Checkbox1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Checkbox1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Checkbox1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Checkbox1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `toggle(): boolean` | `controls.Checkbox1.toggle()` | Switch between true and false and return the new state. |
| `show(): void` | `controls.Checkbox1.show()` | Show the control again. |
| `hide(): void` | `controls.Checkbox1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Checkbox1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Checkbox1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Checkbox1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Checkbox1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Checkbox1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Checkbox1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Checkbox1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Checkbox1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: boolean`, `event.previousValue: boolean`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-clock"></a>

## Clock · `Clock1`

Show the current time, including seconds.

`kind` · `clock`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Clock1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Clock1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Clock1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Clock1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Clock1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Clock1.kind` | The type of this object. |
| `x: number` | `controls.Clock1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Clock1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Clock1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Clock1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Clock1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Clock1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Clock1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Clock1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Clock1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Clock1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Clock1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Clock1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Clock1.show()` | Show the control again. |
| `hide(): void` | `controls.Clock1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Clock1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Clock1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Clock1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Clock1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Clock1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Clock1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Clock1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Clock1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-colorpicker"></a>

## Color picker · `ColorPicker1`

Let someone choose a color.

`kind` · `colorPicker`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.ColorPicker1.value = "#00CC88"` | Selected color as a hex code, such as "#FF8400". |
| `visible: boolean` | `controls.ColorPicker1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.ColorPicker1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.ColorPicker1.kind` | The type of this object. |
| `x: number` | `controls.ColorPicker1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.ColorPicker1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.ColorPicker1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.ColorPicker1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.ColorPicker1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.ColorPicker1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.ColorPicker1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.ColorPicker1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.ColorPicker1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.ColorPicker1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.ColorPicker1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.ColorPicker1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.ColorPicker1.show()` | Show the control again. |
| `hide(): void` | `controls.ColorPicker1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.ColorPicker1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.ColorPicker1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.ColorPicker1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.ColorPicker1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.ColorPicker1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.ColorPicker1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.ColorPicker1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.ColorPicker1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-custom"></a>

## Custom control · `Custom1`

Build a reusable control from smaller parts. Each copy keeps its own values.

`kind` · `custom`

| Property | Example | Description | Widget |
|---|---|---|---|
| `visible: boolean` | `controls.Custom1.visible = false` | Set to false to hide this control or true to show it. | ✓ |
| `readonly name: string` | `controls.Custom1.name` | The JavaScript name of this object. | ✓ |
| `readonly kind: string` | `controls.Custom1.kind` | The type of this object. | ✓ |
| `x: number` | `controls.Custom1.x = 2` | Left edge in canvas points. Increase to move right. | — |
| `y: number` | `controls.Custom1.y = 2` | Top edge in canvas points. Increase to move down. | — |
| `readonly width: number` | `controls.Custom1.width` | Width before scaling. Set it in Size & position. | — |
| `readonly height: number` | `controls.Custom1.height` | Height before scaling. Set it in Size & position. | — |
| `scale: number` | `controls.Custom1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. | — |
| `rotation: number` | `controls.Custom1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. | — |
| `opacity: number` | `controls.Custom1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. | — |
| `backgroundColor: string` | `controls.Custom1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". | ✓ |
| `velocityX: number` | `controls.Custom1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. | — |
| `velocityY: number` | `controls.Custom1.velocityY = 2` | Vertical speed in points per second. Negative moves up. | — |
| `gravity: number` | `controls.Custom1.gravity = 2` | How much downward speed increases each second. | — |
| `restitution: number` | `controls.Custom1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. | — |

| Method | Example | Description | Widget |
|---|---|---|---|
| `show(): void` | `controls.Custom1.show()` | Show the control again. | ✓ |
| `hide(): void` | `controls.Custom1.hide()` | Hide the control until another event shows it. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Custom1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Custom1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Custom1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Custom1.spin(500)` | Turn once clockwise in the given number of milliseconds. | — |
| `bounce(): Promise<void>` | `await controls.Custom1.bounce()` | Hop up and land back in the same place. | — |
| `shake(): Promise<void>` | `await controls.Custom1.shake()` | Wiggle this control from side to side. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Custom1.fadeIn(450)` | Show the control gradually over this many milliseconds. | — |
| `inspect(): Record<string, unknown>` | `controls.Custom1.inspect()` | Read a snapshot of the properties. Tables show the row count. | ✓ |

| Event | When | Fields | Widget |
|---|---|---|---|
| `onTap` | When tapped | — | ✓ |
| `onShow` | When shown | — | ✓ |
| `onHide` | When hidden | — | ✓ |

<a id="control-dpad"></a>

## D-pad · `Dpad1`

Steer in four directions.

`kind` · `dpad`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Dpad1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Dpad1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Dpad1.kind` | The type of this object. |
| `x: number` | `controls.Dpad1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Dpad1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Dpad1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Dpad1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Dpad1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Dpad1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Dpad1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Dpad1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Dpad1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Dpad1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Dpad1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Dpad1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Dpad1.show()` | Show the control again. |
| `hide(): void` | `controls.Dpad1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Dpad1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Dpad1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Dpad1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Dpad1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Dpad1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Dpad1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Dpad1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Dpad1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-datatable"></a>

## Data Table · `DataTable1`

Keep records in rows and columns. This component stores the data for tables and charts.

`kind` · `dataTable`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `readonly rows: Row[]` | `controls.DataTable1.rows` | A copy of the rows. Use add(), update() or remove() to change the table. |
| `readonly name: string` | `controls.DataTable1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.DataTable1.kind` | The type of this object. |

| Method | Example | Description |
|---|---|---|
| `add(fields: Row): void` | `controls.DataTable1.add({value: 5})` | Add a row with column names and values. Omitted fields get their defaults. |
| `update(index: number, fields: Row): void` | `controls.DataTable1.update(0, {value: 5})` | Change fields in an existing row. The first row is 0. |
| `remove(index: number): void` | `controls.DataTable1.remove(0)` | Delete an existing row by number. The first row is 0. |
| `sum(column: string): number` | `controls.DataTable1.sum("value")` | Return the total of a numeric column. |
| `addRow(): void` | `controls.DataTable1.addRow()` | Open the new row form in Play. Try it from a button tap, screen open or submit. Available in `onGamepad`, `onButtonA`, `onButtonB`, `onTap`, `onOpen`, `onSubmit`, `onHold`, `onDoubleTap`, `onTouch`, `onRelease`, `onCheck`, `onUncheck`, `onSlideEnd`, `onRowTap`, `onBarTap`. |
| `inspect(): Record<string, unknown>` | `controls.DataTable1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: number`, `event.previousValue: number`, `event.source: string`, `event.row?: Row`, `event.index?: number` |
| `onAdd` | When a row is added | `event.row: Row`, `event.index: number` |
| `onEdit` | When a row is edited | `event.row: Row`, `event.index: number` |
| `onDelete` | When a row is deleted | `event.row: Row`, `event.index: number` |

<a id="control-datepicker"></a>

## Date picker · `DatePicker1`

Pick a date from a compact field.

`kind` · `datePicker`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.DatePicker1.value = "2026-03-01"` | Read or set the selected date as YYYY-MM-DD, for example 2028-02-29. |
| `visible: boolean` | `controls.DatePicker1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.DatePicker1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.DatePicker1.kind` | The type of this object. |
| `x: number` | `controls.DatePicker1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.DatePicker1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.DatePicker1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.DatePicker1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.DatePicker1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.DatePicker1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.DatePicker1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.DatePicker1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.DatePicker1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.DatePicker1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.DatePicker1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.DatePicker1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.DatePicker1.show()` | Show the control again. |
| `hide(): void` | `controls.DatePicker1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.DatePicker1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.DatePicker1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.DatePicker1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.DatePicker1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.DatePicker1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.DatePicker1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.DatePicker1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.DatePicker1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-dice"></a>

## Dice · `Dice1`

Roll a number from **1** to **6** with a tap.

`kind` · `dice`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: number` | `controls.Dice1.value = 2` | The current number. Use += 1 to increase it by one. |
| `visible: boolean` | `controls.Dice1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Dice1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Dice1.kind` | The type of this object. |
| `x: number` | `controls.Dice1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Dice1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Dice1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Dice1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Dice1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Dice1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Dice1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Dice1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Dice1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Dice1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Dice1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Dice1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Dice1.show()` | Show the control again. |
| `hide(): void` | `controls.Dice1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Dice1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Dice1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Dice1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Dice1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Dice1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Dice1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Dice1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Dice1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onTap` | When rolled | `event.value: number`, `event.previousValue: number` |
| `onChange` | When the value changes | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-drawing"></a>

## Drawing · `Drawing1`

Draw with a finger or with JavaScript.

`kind` · `drawing`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `image: string \| undefined` | `controls.Drawing1.image = "photo1"` | A temporary photo reference from the camera or photo picker. Initially undefined. |
| `visible: boolean` | `controls.Drawing1.visible = false` | Set to false to hide this control or true to show it. |
| `penX: number` | `controls.Drawing1.penX = 2` | Horizontal drawing position, measured from the left. |
| `penY: number` | `controls.Drawing1.penY = 2` | Vertical drawing position, measured from the top. |
| `heading: number` | `controls.Drawing1.heading = 2` | Drawing direction in degrees. 0 points right and 90 points down. |
| `readonly name: string` | `controls.Drawing1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Drawing1.kind` | The type of this object. |
| `x: number` | `controls.Drawing1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Drawing1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Drawing1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Drawing1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Drawing1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Drawing1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Drawing1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Drawing1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Drawing1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Drawing1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Drawing1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Drawing1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `forward(distance: number, color?: string): void` | `controls.Drawing1.forward(30)` | Draw forward by this many points. Add a color as a second argument if you like. |
| `turn(degrees: number): void` | `controls.Drawing1.turn(90)` | Turn clockwise in degrees. Use a negative angle to turn left. |
| `circle(x: number, y: number, radius: number, color?: string): void` | `controls.Drawing1.circle(40, 40, 20, "blue")` | Draw a filled circle using center x, center y, radius and color. |
| `rect(x: number, y: number, width: number, height: number, color?: string): void` | `controls.Drawing1.rect(10, 10, 60, 30, "teal")` | Draw a rectangle with x, y, width, height and color. |
| `line(x1: number, y1: number, x2: number, y2: number, color?: string): void` | `controls.Drawing1.line(0, 0, 80, 60, "purple")` | Draw from the first x, y pair to the second in the chosen color. |
| `write(text: string \| number \| boolean, x: number, y: number, color?: string): void` | `controls.Drawing1.write("⭐", 40, 40, "black")` | Draw text at x, y in the chosen color. |
| `clear(): void` | `controls.Drawing1.clear()` | Erase the drawing. The pen keeps its position and direction. |
| `share(): boolean \| null` | `controls.Drawing1.share()` | Ask to share the drawing during Play. |
| `show(): void` | `controls.Drawing1.show()` | Show the control again. |
| `hide(): void` | `controls.Drawing1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Drawing1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Drawing1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Drawing1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Drawing1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Drawing1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Drawing1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Drawing1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Drawing1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |
| `onFrame` | Each game tick | `event.dt: number` |
| `onCollision` | When touching another control | `event.other: ControlRef` |

<a id="control-dropdown"></a>

## Dropdown · `Dropdown1`

Pick one option from a compact menu.

`kind` · `dropdown`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Dropdown1.value = "B"` | The selected option. Use the exact text of a choice. |
| `visible: boolean` | `controls.Dropdown1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Dropdown1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Dropdown1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Dropdown1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Dropdown1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Dropdown1.kind` | The type of this object. |
| `x: number` | `controls.Dropdown1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Dropdown1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Dropdown1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Dropdown1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Dropdown1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Dropdown1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Dropdown1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Dropdown1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Dropdown1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Dropdown1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Dropdown1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Dropdown1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `select(index: number): string` | `controls.Dropdown1.select(0)` | Select an option by number and return its text. The first is 0. This does not fire onChange. |
| `show(): void` | `controls.Dropdown1.show()` | Show the control again. |
| `hide(): void` | `controls.Dropdown1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Dropdown1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Dropdown1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Dropdown1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Dropdown1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Dropdown1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Dropdown1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Dropdown1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Dropdown1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-emoji"></a>

## Emoji · `Emoji1`

Offer a row of faces for a mood check.

`kind` · `emoji`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Emoji1.value = "B"` | The selected option. Use the exact text of a choice. |
| `visible: boolean` | `controls.Emoji1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Emoji1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Emoji1.kind` | The type of this object. |
| `x: number` | `controls.Emoji1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Emoji1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Emoji1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Emoji1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Emoji1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Emoji1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Emoji1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Emoji1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Emoji1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Emoji1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Emoji1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Emoji1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `select(index: number): string` | `controls.Emoji1.select(0)` | Select an option by number and return its text. The first is 0. This does not fire onChange. |
| `show(): void` | `controls.Emoji1.show()` | Show the control again. |
| `hide(): void` | `controls.Emoji1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Emoji1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Emoji1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Emoji1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Emoji1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Emoji1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Emoji1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Emoji1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Emoji1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-grid"></a>

## Grid · `Grid1`

Arrange choices in three columns.

`kind` · `grid`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Grid1.value = "B"` | The selected option. Use the exact text of a choice. |
| `visible: boolean` | `controls.Grid1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Grid1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Grid1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Grid1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Grid1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Grid1.kind` | The type of this object. |
| `x: number` | `controls.Grid1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Grid1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Grid1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Grid1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Grid1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Grid1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Grid1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Grid1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Grid1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Grid1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Grid1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Grid1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `select(index: number): string` | `controls.Grid1.select(0)` | Select an option by number and return its text. The first is 0. This does not fire onChange. |
| `show(): void` | `controls.Grid1.show()` | Show the control again. |
| `hide(): void` | `controls.Grid1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Grid1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Grid1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Grid1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Grid1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Grid1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Grid1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Grid1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Grid1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-image"></a>

## Image · `Image1`

Place a photo on the canvas.

`kind` · `image`

| Property | Example | Description | Widget |
|---|---|---|---|
| `image: string \| undefined` | `controls.Image1.image = "photo1"` | A temporary photo reference from the camera or photo picker. Initially undefined. | — |
| `visible: boolean` | `controls.Image1.visible = false` | Set to false to hide this control or true to show it. | ✓ |
| `frame: number` | `controls.Image1.frame = 0` | Pick a frame and pause there. The first frame is 0. | — |
| `readonly frameCount: number` | `controls.Image1.frameCount` | How many frames the picture has. | — |
| `readonly animating: boolean` | `controls.Image1.animating` | True while frames are playing. | — |
| `readonly name: string` | `controls.Image1.name` | The JavaScript name of this object. | ✓ |
| `readonly kind: string` | `controls.Image1.kind` | The type of this object. | ✓ |
| `x: number` | `controls.Image1.x = 2` | Left edge in canvas points. Increase to move right. | — |
| `y: number` | `controls.Image1.y = 2` | Top edge in canvas points. Increase to move down. | — |
| `readonly width: number` | `controls.Image1.width` | Width before scaling. Set it in Size & position. | — |
| `readonly height: number` | `controls.Image1.height` | Height before scaling. Set it in Size & position. | — |
| `scale: number` | `controls.Image1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. | — |
| `rotation: number` | `controls.Image1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. | — |
| `opacity: number` | `controls.Image1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. | — |
| `backgroundColor: string` | `controls.Image1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". | ✓ |
| `velocityX: number` | `controls.Image1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. | — |
| `velocityY: number` | `controls.Image1.velocityY = 2` | Vertical speed in points per second. Negative moves up. | — |
| `gravity: number` | `controls.Image1.gravity = 2` | How much downward speed increases each second. | — |
| `restitution: number` | `controls.Image1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. | — |

| Method | Example | Description | Widget |
|---|---|---|---|
| `play(): void` | `controls.Image1.play()` | Loop the frames in the sprite editor. | — |
| `stop(): void` | `controls.Image1.stop()` | Pause on the current frame. | — |
| `clone(): this & { removeClone(): void }` | `controls.Image1.clone()` | Return a temporary copy. Save it as a variable and call removeClone() on the copy to remove it. | — |
| `show(): void` | `controls.Image1.show()` | Show the control again. | ✓ |
| `hide(): void` | `controls.Image1.hide()` | Hide the control until another event shows it. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Image1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Image1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Image1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Image1.spin(500)` | Turn once clockwise in the given number of milliseconds. | — |
| `bounce(): Promise<void>` | `await controls.Image1.bounce()` | Hop up and land back in the same place. | — |
| `shake(): Promise<void>` | `await controls.Image1.shake()` | Wiggle this control from side to side. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Image1.fadeIn(450)` | Show the control gradually over this many milliseconds. | — |
| `inspect(): Record<string, unknown>` | `controls.Image1.inspect()` | Read a snapshot of the properties. Tables show the row count. | ✓ |

| Event | When | Fields | Widget |
|---|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onTap` | When tapped | — | ✓ |
| `onDoubleTap` | When double-tapped | — | Play only |
| `onHold` | When long-pressed | — | Play only |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onShow` | When shown | — | ✓ |
| `onHide` | When hidden | — | ✓ |
| `onFrame` | Each game tick | `event.dt: number` | — |
| `onCollision` | When touching another control | `event.other: ControlRef` | — |

<a id="control-input"></a>

## Input · `Input1`

Let someone type a short answer.

`kind` · `input`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Input1.value = "Hello"` | The answer in the field, up to 120 characters. Set the placeholder in the inspector. |
| `visible: boolean` | `controls.Input1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Input1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Input1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Input1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Input1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Input1.kind` | The type of this object. |
| `x: number` | `controls.Input1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Input1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Input1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Input1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Input1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Input1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Input1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Input1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Input1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Input1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Input1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Input1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `clear(): void` | `controls.Input1.clear()` | Empty the answer and keep the placeholder. |
| `show(): void` | `controls.Input1.show()` | Show the control again. |
| `hide(): void` | `controls.Input1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Input1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Input1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Input1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Input1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Input1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Input1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Input1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Input1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onSubmit` | When submitted | `event.value: string` |
| `onFocus` | When editing begins | `event.value: string` |
| `onBlur` | When editing ends | `event.value: string` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-joystick"></a>

## Joystick · `Joystick1`

Steer freely in any direction.

`kind` · `joystick`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Joystick1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Joystick1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Joystick1.kind` | The type of this object. |
| `x: number` | `controls.Joystick1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Joystick1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Joystick1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Joystick1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Joystick1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Joystick1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Joystick1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Joystick1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Joystick1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Joystick1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Joystick1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Joystick1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Joystick1.show()` | Show the control again. |
| `hide(): void` | `controls.Joystick1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Joystick1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Joystick1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Joystick1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Joystick1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Joystick1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Joystick1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Joystick1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Joystick1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-keyboard"></a>

## Keyboard · `Keyboard1`

Play notes with piano keys.

`kind` · `keyboard`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Keyboard1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Keyboard1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Keyboard1.kind` | The type of this object. |
| `x: number` | `controls.Keyboard1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Keyboard1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Keyboard1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Keyboard1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Keyboard1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Keyboard1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Keyboard1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Keyboard1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Keyboard1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Keyboard1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Keyboard1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Keyboard1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Keyboard1.show()` | Show the control again. |
| `hide(): void` | `controls.Keyboard1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Keyboard1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Keyboard1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Keyboard1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Keyboard1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Keyboard1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Keyboard1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Keyboard1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Keyboard1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onNote` | When played | `event.note: number` |
| `onNoteOff` | When a key is released | `event.note: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-list"></a>

## List · `List1`

Choose a row in a scrolling list.

`kind` · `list`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.List1.value = "B"` | The selected option. Use the exact text of a choice. |
| `visible: boolean` | `controls.List1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.List1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.List1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.List1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.List1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.List1.kind` | The type of this object. |
| `x: number` | `controls.List1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.List1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.List1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.List1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.List1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.List1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.List1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.List1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.List1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.List1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.List1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.List1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `select(index: number): string` | `controls.List1.select(0)` | Select an option by number and return its text. The first is 0. This does not fire onChange. |
| `show(): void` | `controls.List1.show()` | Show the control again. |
| `hide(): void` | `controls.List1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.List1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.List1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.List1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.List1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.List1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.List1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.List1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.List1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-map"></a>

## Map · `Map1`

Show a place with a pin on a map.

`kind` · `map`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Map1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Map1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Map1.kind` | The type of this object. |
| `x: number` | `controls.Map1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Map1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Map1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Map1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Map1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Map1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Map1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Map1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Map1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Map1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Map1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Map1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `center(latitude: number, longitude: number): void` | `controls.Map1.center(50.8466, 4.3528)` | Move the main pin to a latitude and longitude. |
| `addPin(latitude: number, longitude: number, label?: string): void` | `controls.Map1.addPin(51.05, 3.72, "Gent")` | Add a pin using latitude, longitude and a label. |
| `drawRoute(points: Point[]): void` | `controls.Map1.drawRoute([[51.05, 3.72], [51.22, 4.4]])` | Join a list of latitude and longitude pairs with a line. |
| `clear(): void` | `controls.Map1.clear()` | Remove the extra pins and route. |
| `show(): void` | `controls.Map1.show()` | Show the control again. |
| `hide(): void` | `controls.Map1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Map1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Map1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Map1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Map1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Map1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Map1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Map1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Map1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-microbit"></a>

## micro:bit · `Microbit1`

Control a 5×5 LED display with buttons, motion and sensor readings. Try the simulator without a board.

`kind` · `microbit`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `readonly temperature: number` | `controls.Microbit1.temperature` | Board temperature in degrees Celsius. |
| `readonly connected: boolean` | `controls.Microbit1.connected` | True when using a physical micro:bit. |
| `readonly accelerationX: number` | `controls.Microbit1.accelerationX` | Acceleration in milli-g. Gravity is about 1024. |
| `readonly accelerationY: number` | `controls.Microbit1.accelerationY` | Acceleration in milli-g. Gravity is about 1024. |
| `readonly accelerationZ: number` | `controls.Microbit1.accelerationZ` | Acceleration in milli-g. Gravity is about 1024. |
| `visible: boolean` | `controls.Microbit1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Microbit1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Microbit1.kind` | The type of this object. |
| `x: number` | `controls.Microbit1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Microbit1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Microbit1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Microbit1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Microbit1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Microbit1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Microbit1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Microbit1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Microbit1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Microbit1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Microbit1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Microbit1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `showIcon(name: string): void` | `controls.Microbit1.showIcon("heart")` | Light up a heart, happy, sad, yes or no icon. |
| `showText(text: string \| number \| boolean): void` | `controls.Microbit1.showText("Hi!")` | Scroll up to 17 printable ASCII characters. |
| `setPixel(x: number, y: number, on?: boolean): void` | `controls.Microbit1.setPixel(2, 2, true)` | Switch one LED on or off. Both coordinates run from 0 to 4. |
| `clear(): void` | `controls.Microbit1.clear()` | Turn off all 25 LEDs. |
| `readPin(pin: number): number` | `controls.Microbit1.readPin(0)` | Read the last value on pin 0, 1 or 2, from 0 to 1023. |
| `send(text: string \| number \| boolean): void` | `controls.Microbit1.send("Go!")` | Send up to 17 printable ASCII characters. The bridge echoes them to onMessage. |
| `show(): void` | `controls.Microbit1.show()` | Show the control again. |
| `hide(): void` | `controls.Microbit1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Microbit1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Microbit1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Microbit1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Microbit1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Microbit1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Microbit1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Microbit1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Microbit1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onButtonA` | When A is pressed | — |
| `onButtonB` | When B is pressed | — |
| `onShake` | When shaken | — |
| `onTilt` | When tilted | `event.x: number`, `event.y: number`, `event.z: number` |
| `onTemperature` | When temperature changes | `event.temperature: number` |
| `onPinChange` | When a pin changes | `event.pin: number`, `event.value: number` |
| `onMessage` | When a message arrives | `event.message: string`, `event.sender: string` |
| `onConnect` | When connected | — |
| `onDisconnect` | When disconnected | — |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-navigation"></a>

## Navigation bar · `Navigation1`

Move to the previous or next screen with arrows. The middle shows the current screen name.

`kind` · `navigation`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Navigation1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Navigation1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Navigation1.kind` | The type of this object. |
| `x: number` | `controls.Navigation1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Navigation1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Navigation1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Navigation1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Navigation1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Navigation1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Navigation1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Navigation1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Navigation1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Navigation1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Navigation1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Navigation1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `select(index: number): void` | `controls.Navigation1.select(0)` | Open a screen by number. The first screen is 0. Only a user selection fires onChange. |
| `show(): void` | `controls.Navigation1.show()` | Show the control again. |
| `hide(): void` | `controls.Navigation1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Navigation1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Navigation1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Navigation1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Navigation1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Navigation1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Navigation1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Navigation1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Navigation1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When navigating | `event.value: string`, `event.previousValue: string`, `event.source: string`, `event.index: number`, `event.previousIndex: number` |

<a id="control-network"></a>

## Network · `Network1`

Request data from an HTTPS address and read a value from the JSON response.

`kind` · `network`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `readonly value: string` | `controls.Network1.value` | The latest response value as text. Read it after a refresh. |
| `readonly name: string` | `controls.Network1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Network1.kind` | The type of this object. |

| Method | Example | Description |
|---|---|---|
| `fetch(): void` | `controls.Network1.fetch()` | Request data. Try it from a button tap, screen open, submit or timer finish. Read the result in onRefresh. Available in `onAppear`, `onResume`, `onGamepad`, `onButtonA`, `onButtonB`, `onTap`, `onOpen`, `onFinish`, `onSubmit`, `onHold`, `onDoubleTap`, `onTouch`, `onRelease`, `onCheck`, `onUncheck`, `onSlideEnd`, `onStart`, `onRowTap`, `onBarTap`. |
| `inspect(): Record<string, unknown>` | `controls.Network1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onRefresh` | When refreshed | `event.value: string` |
| `onError` | When request fails | `event.error: string` |
| `onRequest` | When a request starts | — |

<a id="control-number"></a>

## Number · `Number1`

Display a number such as a score.

`kind` · `number`

| Property | Example | Description | Widget |
|---|---|---|---|
| `value: number` | `controls.Number1.value = 2` | The current number. Use += 1 to increase it by one. | ✓ |
| `visible: boolean` | `controls.Number1.visible = false` | Set to false to hide this control or true to show it. | ✓ |
| `fontName: string` | `controls.Number1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. | ✓ |
| `fontSize: number` | `controls.Number1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. | ✓ |
| `readonly name: string` | `controls.Number1.name` | The JavaScript name of this object. | ✓ |
| `readonly kind: string` | `controls.Number1.kind` | The type of this object. | ✓ |
| `x: number` | `controls.Number1.x = 2` | Left edge in canvas points. Increase to move right. | — |
| `y: number` | `controls.Number1.y = 2` | Top edge in canvas points. Increase to move down. | — |
| `readonly width: number` | `controls.Number1.width` | Width before scaling. Set it in Size & position. | — |
| `readonly height: number` | `controls.Number1.height` | Height before scaling. Set it in Size & position. | — |
| `scale: number` | `controls.Number1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. | — |
| `rotation: number` | `controls.Number1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. | — |
| `opacity: number` | `controls.Number1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. | — |
| `backgroundColor: string` | `controls.Number1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". | ✓ |
| `velocityX: number` | `controls.Number1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. | — |
| `velocityY: number` | `controls.Number1.velocityY = 2` | Vertical speed in points per second. Negative moves up. | — |
| `gravity: number` | `controls.Number1.gravity = 2` | How much downward speed increases each second. | — |
| `restitution: number` | `controls.Number1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. | — |

| Method | Example | Description | Widget |
|---|---|---|---|
| `increment(amount?: number): number` | `controls.Number1.increment(1)` | Add an amount and return the new value. Use a negative amount to subtract. | ✓ |
| `show(): void` | `controls.Number1.show()` | Show the control again. | ✓ |
| `hide(): void` | `controls.Number1.hide()` | Hide the control until another event shows it. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Number1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Number1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Number1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Number1.spin(500)` | Turn once clockwise in the given number of milliseconds. | — |
| `bounce(): Promise<void>` | `await controls.Number1.bounce()` | Hop up and land back in the same place. | — |
| `shake(): Promise<void>` | `await controls.Number1.shake()` | Wiggle this control from side to side. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Number1.fadeIn(450)` | Show the control gradually over this many milliseconds. | — |
| `inspect(): Record<string, unknown>` | `controls.Number1.inspect()` | Read a snapshot of the properties. Tables show the row count. | ✓ |

| Event | When | Fields | Widget |
|---|---|---|---|
| `onChange` | When the value changes | `event.value: number`, `event.previousValue: number`, `event.source: string` | ✓ |
| `onTap` | When tapped | — | ✓ |
| `onDoubleTap` | When double-tapped | — | Play only |
| `onHold` | When long-pressed | — | Play only |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onShow` | When shown | — | ✓ |
| `onHide` | When hidden | — | ✓ |

<a id="control-particles"></a>

## Particles · `Particles1`

Add a shower of animated dots.

`kind` · `particles`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Particles1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Particles1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Particles1.kind` | The type of this object. |
| `x: number` | `controls.Particles1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Particles1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Particles1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Particles1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Particles1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Particles1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Particles1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Particles1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Particles1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Particles1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Particles1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Particles1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `burst(): void` | `controls.Particles1.burst()` | Send out a burst of particles. |
| `show(): void` | `controls.Particles1.show()` | Show the control again. |
| `hide(): void` | `controls.Particles1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Particles1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Particles1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Particles1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Particles1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Particles1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Particles1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Particles1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Particles1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |
| `onFrame` | Each game tick | `event.dt: number` |
| `onCollision` | When touching another control | `event.other: ControlRef` |

<a id="control-ball"></a>

## Physics body · `Ball1`

Make a ball that moves and bounces against the canvas edges.

`kind` · `ball`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Ball1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Ball1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Ball1.kind` | The type of this object. |
| `x: number` | `controls.Ball1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Ball1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Ball1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Ball1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Ball1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Ball1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Ball1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Ball1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Ball1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Ball1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Ball1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Ball1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `clone(): this & { removeClone(): void }` | `controls.Ball1.clone()` | Return a temporary copy. Save it as a variable and call removeClone() on the copy to remove it. |
| `show(): void` | `controls.Ball1.show()` | Show the control again. |
| `hide(): void` | `controls.Ball1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Ball1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Ball1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Ball1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Ball1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Ball1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Ball1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Ball1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Ball1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |
| `onFrame` | Each game tick | `event.dt: number` |
| `onCollision` | When touching another control | `event.other: ControlRef` |

<a id="control-popup"></a>

## Pop-up · `Popup1`

Open a short message with an OK button.

`kind` · `popup`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string \| boolean` | `controls.Popup1.value = "Hello"` | Set the message before opening. Confirming replaces it with true. |
| `visible: boolean` | `controls.Popup1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Popup1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Popup1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Popup1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Popup1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Popup1.kind` | The type of this object. |
| `x: number` | `controls.Popup1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Popup1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Popup1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Popup1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Popup1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Popup1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Popup1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Popup1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Popup1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Popup1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Popup1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Popup1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Popup1.show()` | Show the control again. |
| `hide(): void` | `controls.Popup1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Popup1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Popup1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Popup1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Popup1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Popup1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Popup1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Popup1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Popup1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: boolean`, `event.previousValue: string \| boolean`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-progress"></a>

## Progress · `Progress1`

Show how far a value has moved towards its maximum.

`kind` · `progress`

| Property | Example | Description | Widget |
|---|---|---|---|
| `value: number` | `controls.Progress1.value = 2` | The current number. Use += 1 to increase it by one. | ✓ |
| `visible: boolean` | `controls.Progress1.visible = false` | Set to false to hide this control or true to show it. | ✓ |
| `readonly name: string` | `controls.Progress1.name` | The JavaScript name of this object. | ✓ |
| `readonly kind: string` | `controls.Progress1.kind` | The type of this object. | ✓ |
| `x: number` | `controls.Progress1.x = 2` | Left edge in canvas points. Increase to move right. | — |
| `y: number` | `controls.Progress1.y = 2` | Top edge in canvas points. Increase to move down. | — |
| `readonly width: number` | `controls.Progress1.width` | Width before scaling. Set it in Size & position. | — |
| `readonly height: number` | `controls.Progress1.height` | Height before scaling. Set it in Size & position. | — |
| `scale: number` | `controls.Progress1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. | — |
| `rotation: number` | `controls.Progress1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. | — |
| `opacity: number` | `controls.Progress1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. | — |
| `backgroundColor: string` | `controls.Progress1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". | ✓ |
| `velocityX: number` | `controls.Progress1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. | — |
| `velocityY: number` | `controls.Progress1.velocityY = 2` | Vertical speed in points per second. Negative moves up. | — |
| `gravity: number` | `controls.Progress1.gravity = 2` | How much downward speed increases each second. | — |
| `restitution: number` | `controls.Progress1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. | — |

| Method | Example | Description | Widget |
|---|---|---|---|
| `show(): void` | `controls.Progress1.show()` | Show the control again. | ✓ |
| `hide(): void` | `controls.Progress1.hide()` | Hide the control until another event shows it. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Progress1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Progress1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Progress1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Progress1.spin(500)` | Turn once clockwise in the given number of milliseconds. | — |
| `bounce(): Promise<void>` | `await controls.Progress1.bounce()` | Hop up and land back in the same place. | — |
| `shake(): Promise<void>` | `await controls.Progress1.shake()` | Wiggle this control from side to side. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Progress1.fadeIn(450)` | Show the control gradually over this many milliseconds. | — |
| `inspect(): Record<string, unknown>` | `controls.Progress1.inspect()` | Read a snapshot of the properties. Tables show the row count. | ✓ |

| Event | When | Fields | Widget |
|---|---|---|---|
| `onChange` | When the value changes | `event.value: number`, `event.previousValue: number`, `event.source: string` | ✓ |
| `onFull` | When full | `event.value: number` | ✓ |
| `onEmpty` | When empty | `event.value: number` | ✓ |
| `onTap` | When tapped | — | ✓ |
| `onDoubleTap` | When double-tapped | — | Play only |
| `onHold` | When long-pressed | — | Play only |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onShow` | When shown | — | ✓ |
| `onHide` | When hidden | — | ✓ |

<a id="control-random"></a>

## Random number · `Random1`

Choose a random whole number from **1** to **100**.

`kind` · `random`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: number` | `controls.Random1.value = 2` | The last draw, from 1 to 100. Starts at 0. |
| `visible: boolean` | `controls.Random1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Random1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Random1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Random1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Random1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Random1.kind` | The type of this object. |
| `x: number` | `controls.Random1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Random1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Random1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Random1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Random1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Random1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Random1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Random1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Random1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Random1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Random1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Random1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Random1.show()` | Show the control again. |
| `hide(): void` | `controls.Random1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Random1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Random1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Random1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Random1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Random1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Random1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Random1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Random1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-recorder"></a>

## Recorder · `Recorder1`

Record a short sound and play it back.

`kind` · `recorder`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Recorder1.value = "recording"` | Becomes "recording" after you stop recording. Use Play to listen. |
| `visible: boolean` | `controls.Recorder1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Recorder1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Recorder1.kind` | The type of this object. |
| `x: number` | `controls.Recorder1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Recorder1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Recorder1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Recorder1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Recorder1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Recorder1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Recorder1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Recorder1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Recorder1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Recorder1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Recorder1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Recorder1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Recorder1.show()` | Show the control again. |
| `hide(): void` | `controls.Recorder1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Recorder1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Recorder1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Recorder1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Recorder1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Recorder1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Recorder1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Recorder1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Recorder1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-ring"></a>

## Ring · `Ring1`

Fill a circle as a number grows.

`kind` · `ring`

| Property | Example | Description | Widget |
|---|---|---|---|
| `value: number` | `controls.Ring1.value = 2` | The current number. Use += 1 to increase it by one. | ✓ |
| `visible: boolean` | `controls.Ring1.visible = false` | Set to false to hide this control or true to show it. | ✓ |
| `fontName: string` | `controls.Ring1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. | ✓ |
| `fontSize: number` | `controls.Ring1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. | ✓ |
| `labelColor: string` | `controls.Ring1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. | ✓ |
| `readonly name: string` | `controls.Ring1.name` | The JavaScript name of this object. | ✓ |
| `readonly kind: string` | `controls.Ring1.kind` | The type of this object. | ✓ |
| `x: number` | `controls.Ring1.x = 2` | Left edge in canvas points. Increase to move right. | — |
| `y: number` | `controls.Ring1.y = 2` | Top edge in canvas points. Increase to move down. | — |
| `readonly width: number` | `controls.Ring1.width` | Width before scaling. Set it in Size & position. | — |
| `readonly height: number` | `controls.Ring1.height` | Height before scaling. Set it in Size & position. | — |
| `scale: number` | `controls.Ring1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. | — |
| `rotation: number` | `controls.Ring1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. | — |
| `opacity: number` | `controls.Ring1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. | — |
| `backgroundColor: string` | `controls.Ring1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". | ✓ |
| `velocityX: number` | `controls.Ring1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. | — |
| `velocityY: number` | `controls.Ring1.velocityY = 2` | Vertical speed in points per second. Negative moves up. | — |
| `gravity: number` | `controls.Ring1.gravity = 2` | How much downward speed increases each second. | — |
| `restitution: number` | `controls.Ring1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. | — |

| Method | Example | Description | Widget |
|---|---|---|---|
| `show(): void` | `controls.Ring1.show()` | Show the control again. | ✓ |
| `hide(): void` | `controls.Ring1.hide()` | Hide the control until another event shows it. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Ring1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Ring1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Ring1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Ring1.spin(500)` | Turn once clockwise in the given number of milliseconds. | — |
| `bounce(): Promise<void>` | `await controls.Ring1.bounce()` | Hop up and land back in the same place. | — |
| `shake(): Promise<void>` | `await controls.Ring1.shake()` | Wiggle this control from side to side. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Ring1.fadeIn(450)` | Show the control gradually over this many milliseconds. | — |
| `inspect(): Record<string, unknown>` | `controls.Ring1.inspect()` | Read a snapshot of the properties. Tables show the row count. | ✓ |

| Event | When | Fields | Widget |
|---|---|---|---|
| `onChange` | When the value changes | `event.value: number`, `event.previousValue: number`, `event.source: string` | ✓ |
| `onFull` | When full | `event.value: number` | ✓ |
| `onEmpty` | When empty | `event.value: number` | ✓ |
| `onTap` | When tapped | — | ✓ |
| `onDoubleTap` | When double-tapped | — | Play only |
| `onHold` | When long-pressed | — | Play only |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onShow` | When shown | — | ✓ |
| `onHide` | When hidden | — | ✓ |

<a id="control-searchlist"></a>

## Searchable list · `SearchList1`

Filter a list as you type.

`kind` · `searchList`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.SearchList1.value = "B"` | The selected option. Use the exact text of a choice. |
| `visible: boolean` | `controls.SearchList1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.SearchList1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.SearchList1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.SearchList1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.SearchList1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.SearchList1.kind` | The type of this object. |
| `x: number` | `controls.SearchList1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.SearchList1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.SearchList1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.SearchList1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.SearchList1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.SearchList1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.SearchList1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.SearchList1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.SearchList1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.SearchList1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.SearchList1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.SearchList1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `select(index: number): string` | `controls.SearchList1.select(0)` | Select an option by number and return its text. The first is 0. This does not fire onChange. |
| `show(): void` | `controls.SearchList1.show()` | Show the control again. |
| `hide(): void` | `controls.SearchList1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.SearchList1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.SearchList1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.SearchList1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.SearchList1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.SearchList1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.SearchList1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.SearchList1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.SearchList1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-segmented"></a>

## Segments · `Segmented1`

Place a few choices side by side. Only one can be active.

`kind` · `segmented`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Segmented1.value = "B"` | The selected option. Use the exact text of a choice. |
| `visible: boolean` | `controls.Segmented1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Segmented1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Segmented1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Segmented1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Segmented1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Segmented1.kind` | The type of this object. |
| `x: number` | `controls.Segmented1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Segmented1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Segmented1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Segmented1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Segmented1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Segmented1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Segmented1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Segmented1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Segmented1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Segmented1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Segmented1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Segmented1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `select(index: number): string` | `controls.Segmented1.select(0)` | Select an option by number and return its text. The first is 0. This does not fire onChange. |
| `show(): void` | `controls.Segmented1.show()` | Show the control again. |
| `hide(): void` | `controls.Segmented1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Segmented1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Segmented1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Segmented1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Segmented1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Segmented1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Segmented1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Segmented1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Segmented1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-shape"></a>

## Shape · `Shape1`

Draw a simple colored shape or make a tappable target.

`kind` · `shape`

| Property | Example | Description | Widget |
|---|---|---|---|
| `visible: boolean` | `controls.Shape1.visible = false` | Set to false to hide this control or true to show it. | ✓ |
| `readonly name: string` | `controls.Shape1.name` | The JavaScript name of this object. | ✓ |
| `readonly kind: string` | `controls.Shape1.kind` | The type of this object. | ✓ |
| `x: number` | `controls.Shape1.x = 2` | Left edge in canvas points. Increase to move right. | — |
| `y: number` | `controls.Shape1.y = 2` | Top edge in canvas points. Increase to move down. | — |
| `readonly width: number` | `controls.Shape1.width` | Width before scaling. Set it in Size & position. | — |
| `readonly height: number` | `controls.Shape1.height` | Height before scaling. Set it in Size & position. | — |
| `scale: number` | `controls.Shape1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. | — |
| `rotation: number` | `controls.Shape1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. | — |
| `opacity: number` | `controls.Shape1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. | — |
| `backgroundColor: string` | `controls.Shape1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". | ✓ |
| `velocityX: number` | `controls.Shape1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. | — |
| `velocityY: number` | `controls.Shape1.velocityY = 2` | Vertical speed in points per second. Negative moves up. | — |
| `gravity: number` | `controls.Shape1.gravity = 2` | How much downward speed increases each second. | — |
| `restitution: number` | `controls.Shape1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. | — |

| Method | Example | Description | Widget |
|---|---|---|---|
| `clone(): this & { removeClone(): void }` | `controls.Shape1.clone()` | Return a temporary copy. Save it as a variable and call removeClone() on the copy to remove it. | — |
| `show(): void` | `controls.Shape1.show()` | Show the control again. | ✓ |
| `hide(): void` | `controls.Shape1.hide()` | Hide the control until another event shows it. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Shape1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Shape1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Shape1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Shape1.spin(500)` | Turn once clockwise in the given number of milliseconds. | — |
| `bounce(): Promise<void>` | `await controls.Shape1.bounce()` | Hop up and land back in the same place. | — |
| `shake(): Promise<void>` | `await controls.Shape1.shake()` | Wiggle this control from side to side. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Shape1.fadeIn(450)` | Show the control gradually over this many milliseconds. | — |
| `inspect(): Record<string, unknown>` | `controls.Shape1.inspect()` | Read a snapshot of the properties. Tables show the row count. | ✓ |

| Event | When | Fields | Widget |
|---|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onTap` | When tapped | — | ✓ |
| `onDoubleTap` | When double-tapped | — | Play only |
| `onHold` | When long-pressed | — | Play only |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onShow` | When shown | — | ✓ |
| `onHide` | When hidden | — | ✓ |
| `onFrame` | Each game tick | `event.dt: number` | — |
| `onCollision` | When touching another control | `event.other: ControlRef` | — |

<a id="control-sheet"></a>

## Sheet · `Sheet1`

Present a message on a panel that slides up.

`kind` · `sheet`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string \| boolean` | `controls.Sheet1.value = "Hello"` | Set the message before opening. Confirming replaces it with true. |
| `visible: boolean` | `controls.Sheet1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Sheet1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Sheet1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Sheet1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Sheet1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Sheet1.kind` | The type of this object. |
| `x: number` | `controls.Sheet1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Sheet1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Sheet1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Sheet1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Sheet1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Sheet1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Sheet1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Sheet1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Sheet1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Sheet1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Sheet1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Sheet1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Sheet1.show()` | Show the control again. |
| `hide(): void` | `controls.Sheet1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Sheet1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Sheet1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Sheet1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Sheet1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Sheet1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Sheet1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Sheet1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Sheet1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: boolean`, `event.previousValue: string \| boolean`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-slider"></a>

## Slider · `Slider1`

Choose a value by sliding a thumb along a track.

`kind` · `slider`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: number` | `controls.Slider1.value = 2` | The current number. Use += 1 to increase it by one. |
| `visible: boolean` | `controls.Slider1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Slider1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Slider1.kind` | The type of this object. |
| `x: number` | `controls.Slider1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Slider1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Slider1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Slider1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Slider1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Slider1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Slider1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Slider1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Slider1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Slider1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Slider1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Slider1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Slider1.show()` | Show the control again. |
| `hide(): void` | `controls.Slider1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Slider1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Slider1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Slider1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Slider1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Slider1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Slider1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Slider1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Slider1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onSlideStart` | When dragging begins | `event.value: number` |
| `onSlideEnd` | When dragging ends | `event.value: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-sound"></a>

## Sound · `Sound1`

Play notes from other controls. Sound lives in **Components** above the canvas.

`kind` · `sound`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `readonly name: string` | `controls.Sound1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Sound1.kind` | The type of this object. |

| Method | Example | Description |
|---|---|---|
| `play(note: number): void` | `controls.Sound1.play(event.note)` | Use inside Keyboard’s onNote event. Pass event.note to play the pressed key until release. Available in `onNote`. |
| `chime(): void` | `controls.Sound1.chime()` | Play a short chime. Use outside Sound’s onPlay event. Unavailable in `onPlay`. |
| `inspect(): Record<string, unknown>` | `controls.Sound1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onPlay` | When sound plays | `event.note: number \| null` |
| `onStop` | When the last note stops | — |

<a id="control-bubble"></a>

## Speech bubble · `Bubble1`

Give a character a speech bubble.

`kind` · `bubble`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Bubble1.value = "Hello"` | The message inside the speech bubble. |
| `visible: boolean` | `controls.Bubble1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Bubble1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Bubble1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Bubble1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Bubble1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Bubble1.kind` | The type of this object. |
| `x: number` | `controls.Bubble1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Bubble1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Bubble1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Bubble1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Bubble1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Bubble1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Bubble1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Bubble1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Bubble1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Bubble1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Bubble1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Bubble1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Bubble1.show()` | Show the control again. |
| `hide(): void` | `controls.Bubble1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Bubble1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Bubble1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Bubble1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Bubble1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Bubble1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Bubble1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Bubble1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Bubble1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-sprite"></a>

## Sprite · `Sprite1`

Use a movable symbol as a game character.

`kind` · `sprite`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `text: string` | `controls.Sprite1.text = "heart.fill"` | The symbol name, such as "heart.fill". |
| `visible: boolean` | `controls.Sprite1.visible = false` | Set to false to hide this control or true to show it. |
| `frame: number` | `controls.Sprite1.frame = 0` | Pick a frame and pause there. The first frame is 0. |
| `readonly frameCount: number` | `controls.Sprite1.frameCount` | How many frames the picture has. |
| `readonly animating: boolean` | `controls.Sprite1.animating` | True while frames are playing. |
| `readonly name: string` | `controls.Sprite1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Sprite1.kind` | The type of this object. |
| `x: number` | `controls.Sprite1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Sprite1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Sprite1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Sprite1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Sprite1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Sprite1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Sprite1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Sprite1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Sprite1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Sprite1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Sprite1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Sprite1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `play(): void` | `controls.Sprite1.play()` | Loop the frames in the sprite editor. |
| `stop(): void` | `controls.Sprite1.stop()` | Pause on the current frame. |
| `show(): void` | `controls.Sprite1.show()` | Show the control again. |
| `hide(): void` | `controls.Sprite1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Sprite1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Sprite1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Sprite1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Sprite1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Sprite1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Sprite1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Sprite1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Sprite1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onCatch` | When caught | `event.lives: number` |
| `onMiss` | When missed | `event.lives: number` |
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` |
| `onChange` | When the symbol changes | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |
| `onFrame` | Each game tick | `event.dt: number` |
| `onCollision` | When touching another control | `event.other: ControlRef` |

<a id="control-stepper"></a>

## Stepper · `Stepper1`

Adjust a number one step at a time.

`kind` · `stepper`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: number` | `controls.Stepper1.value = 2` | The current count, from −9999 to 9999. |
| `visible: boolean` | `controls.Stepper1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Stepper1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Stepper1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Stepper1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Stepper1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Stepper1.kind` | The type of this object. |
| `x: number` | `controls.Stepper1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Stepper1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Stepper1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Stepper1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Stepper1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Stepper1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Stepper1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Stepper1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Stepper1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Stepper1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Stepper1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Stepper1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Stepper1.show()` | Show the control again. |
| `hide(): void` | `controls.Stepper1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Stepper1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Stepper1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Stepper1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Stepper1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Stepper1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Stepper1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Stepper1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Stepper1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-sticker"></a>

## Stickers · `Sticker1`

Choose a sticker from a strip of symbols.

`kind` · `sticker`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Sticker1.value = "B"` | The selected option. Use the exact text of a choice. |
| `visible: boolean` | `controls.Sticker1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Sticker1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Sticker1.kind` | The type of this object. |
| `x: number` | `controls.Sticker1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Sticker1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Sticker1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Sticker1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Sticker1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Sticker1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Sticker1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Sticker1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Sticker1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Sticker1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Sticker1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Sticker1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `select(index: number): string` | `controls.Sticker1.select(0)` | Select an option by number and return its text. The first is 0. This does not fire onChange. |
| `show(): void` | `controls.Sticker1.show()` | Show the control again. |
| `hide(): void` | `controls.Sticker1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Sticker1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Sticker1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Sticker1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Sticker1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Sticker1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Sticker1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Sticker1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Sticker1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-stopwatch"></a>

## Stopwatch · `Stopwatch1`

Measure elapsed time with start, pause and reset buttons.

`kind` · `stopwatch`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: number` | `controls.Stopwatch1.value = 2` | Elapsed seconds recorded at the last pause or reset. |
| `visible: boolean` | `controls.Stopwatch1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Stopwatch1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Stopwatch1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Stopwatch1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Stopwatch1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Stopwatch1.kind` | The type of this object. |
| `x: number` | `controls.Stopwatch1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Stopwatch1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Stopwatch1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Stopwatch1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Stopwatch1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Stopwatch1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Stopwatch1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Stopwatch1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Stopwatch1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Stopwatch1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Stopwatch1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Stopwatch1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Stopwatch1.show()` | Show the control again. |
| `hide(): void` | `controls.Stopwatch1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Stopwatch1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Stopwatch1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Stopwatch1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Stopwatch1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Stopwatch1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Stopwatch1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Stopwatch1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Stopwatch1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: number`, `event.previousValue: number`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-symbol"></a>

## Symbol · `Symbol1`

Show a built-in icon without importing a picture.

`kind` · `symbol`

| Property | Example | Description | Widget |
|---|---|---|---|
| `text: string` | `controls.Symbol1.text = "heart.fill"` | The symbol name, such as "heart.fill". | ✓ |
| `visible: boolean` | `controls.Symbol1.visible = false` | Set to false to hide this control or true to show it. | ✓ |
| `readonly name: string` | `controls.Symbol1.name` | The JavaScript name of this object. | ✓ |
| `readonly kind: string` | `controls.Symbol1.kind` | The type of this object. | ✓ |
| `x: number` | `controls.Symbol1.x = 2` | Left edge in canvas points. Increase to move right. | — |
| `y: number` | `controls.Symbol1.y = 2` | Top edge in canvas points. Increase to move down. | — |
| `readonly width: number` | `controls.Symbol1.width` | Width before scaling. Set it in Size & position. | — |
| `readonly height: number` | `controls.Symbol1.height` | Height before scaling. Set it in Size & position. | — |
| `scale: number` | `controls.Symbol1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. | — |
| `rotation: number` | `controls.Symbol1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. | — |
| `opacity: number` | `controls.Symbol1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. | — |
| `backgroundColor: string` | `controls.Symbol1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". | ✓ |
| `velocityX: number` | `controls.Symbol1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. | — |
| `velocityY: number` | `controls.Symbol1.velocityY = 2` | Vertical speed in points per second. Negative moves up. | — |
| `gravity: number` | `controls.Symbol1.gravity = 2` | How much downward speed increases each second. | — |
| `restitution: number` | `controls.Symbol1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. | — |

| Method | Example | Description | Widget |
|---|---|---|---|
| `clone(): this & { removeClone(): void }` | `controls.Symbol1.clone()` | Return a temporary copy. Save it as a variable and call removeClone() on the copy to remove it. | — |
| `show(): void` | `controls.Symbol1.show()` | Show the control again. | ✓ |
| `hide(): void` | `controls.Symbol1.hide()` | Hide the control until another event shows it. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Symbol1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Symbol1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Symbol1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Symbol1.spin(500)` | Turn once clockwise in the given number of milliseconds. | — |
| `bounce(): Promise<void>` | `await controls.Symbol1.bounce()` | Hop up and land back in the same place. | — |
| `shake(): Promise<void>` | `await controls.Symbol1.shake()` | Wiggle this control from side to side. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Symbol1.fadeIn(450)` | Show the control gradually over this many milliseconds. | — |
| `inspect(): Record<string, unknown>` | `controls.Symbol1.inspect()` | Read a snapshot of the properties. Tables show the row count. | ✓ |

| Event | When | Fields | Widget |
|---|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onChange` | When the symbol changes | `event.value: string`, `event.previousValue: string`, `event.source: string` | ✓ |
| `onTap` | When tapped | — | ✓ |
| `onDoubleTap` | When double-tapped | — | Play only |
| `onHold` | When long-pressed | — | Play only |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onShow` | When shown | — | ✓ |
| `onHide` | When hidden | — | ✓ |
| `onFrame` | Each game tick | `event.dt: number` | — |
| `onCollision` | When touching another control | `event.other: ControlRef` | — |

<a id="control-tabs"></a>

## Tab bar · `Tabs1`

Show one tab for each screen in your app. Contraption opens the selected screen for you.

`kind` · `tabs`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Tabs1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Tabs1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Tabs1.kind` | The type of this object. |
| `x: number` | `controls.Tabs1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Tabs1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Tabs1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Tabs1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Tabs1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Tabs1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Tabs1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Tabs1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Tabs1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Tabs1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Tabs1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Tabs1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `select(index: number): void` | `controls.Tabs1.select(0)` | Open a screen by number. The first screen is 0. Only a user selection fires onChange. |
| `show(): void` | `controls.Tabs1.show()` | Show the control again. |
| `hide(): void` | `controls.Tabs1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Tabs1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Tabs1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Tabs1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Tabs1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Tabs1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Tabs1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Tabs1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Tabs1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When a tab is selected | `event.value: string`, `event.previousValue: string`, `event.source: string`, `event.index: number`, `event.previousIndex: number` |

<a id="control-table"></a>

## Table · `Table1`

Display rows from a data table.

`kind` · `table`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Table1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Table1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Table1.kind` | The type of this object. |
| `x: number` | `controls.Table1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Table1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Table1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Table1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Table1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Table1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Table1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Table1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Table1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Table1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Table1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Table1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Table1.show()` | Show the control again. |
| `hide(): void` | `controls.Table1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Table1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Table1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Table1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Table1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Table1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Table1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Table1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Table1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onRowTap` | When a row is tapped | `event.row: Row`, `event.index: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-text"></a>

## Text · `Text1`

Show a caption, greeting or result.

`kind` · `text`

| Property | Example | Description | Widget |
|---|---|---|---|
| `text: string` | `controls.Text1.text = "Hello"` | The caption. Set it to a new message of up to 100 characters. | ✓ |
| `visible: boolean` | `controls.Text1.visible = false` | Set to false to hide this control or true to show it. | ✓ |
| `fontName: string` | `controls.Text1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. | ✓ |
| `fontSize: number` | `controls.Text1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. | ✓ |
| `readonly name: string` | `controls.Text1.name` | The JavaScript name of this object. | ✓ |
| `readonly kind: string` | `controls.Text1.kind` | The type of this object. | ✓ |
| `x: number` | `controls.Text1.x = 2` | Left edge in canvas points. Increase to move right. | — |
| `y: number` | `controls.Text1.y = 2` | Top edge in canvas points. Increase to move down. | — |
| `readonly width: number` | `controls.Text1.width` | Width before scaling. Set it in Size & position. | — |
| `readonly height: number` | `controls.Text1.height` | Height before scaling. Set it in Size & position. | — |
| `scale: number` | `controls.Text1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. | — |
| `rotation: number` | `controls.Text1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. | — |
| `opacity: number` | `controls.Text1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. | — |
| `backgroundColor: string` | `controls.Text1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". | ✓ |
| `velocityX: number` | `controls.Text1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. | — |
| `velocityY: number` | `controls.Text1.velocityY = 2` | Vertical speed in points per second. Negative moves up. | — |
| `gravity: number` | `controls.Text1.gravity = 2` | How much downward speed increases each second. | — |
| `restitution: number` | `controls.Text1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. | — |

| Method | Example | Description | Widget |
|---|---|---|---|
| `clone(): this & { removeClone(): void }` | `controls.Text1.clone()` | Return a temporary copy. Save it as a variable and call removeClone() on the copy to remove it. | — |
| `show(): void` | `controls.Text1.show()` | Show the control again. | ✓ |
| `hide(): void` | `controls.Text1.hide()` | Hide the control until another event shows it. | ✓ |
| `moveTo(x: number, y: number): void` | `controls.Text1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. | — |
| `moveBy(dx: number, dy: number): void` | `controls.Text1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. | — |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Text1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. | — |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Text1.spin(500)` | Turn once clockwise in the given number of milliseconds. | — |
| `bounce(): Promise<void>` | `await controls.Text1.bounce()` | Hop up and land back in the same place. | — |
| `shake(): Promise<void>` | `await controls.Text1.shake()` | Wiggle this control from side to side. | — |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Text1.fadeIn(450)` | Show the control gradually over this many milliseconds. | — |
| `inspect(): Record<string, unknown>` | `controls.Text1.inspect()` | Read a snapshot of the properties. Tables show the row count. | ✓ |

| Event | When | Fields | Widget |
|---|---|---|---|
| `onChange` | When text changes | `event.value: string`, `event.previousValue: string`, `event.source: string` | ✓ |
| `onTap` | When tapped | — | ✓ |
| `onDoubleTap` | When double-tapped | — | Play only |
| `onHold` | When long-pressed | — | Play only |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` | Play only |
| `onShow` | When shown | — | ✓ |
| `onHide` | When hidden | — | ✓ |

<a id="control-timer"></a>

## Timer · `Timer1`

Count down from a duration in seconds.

`kind` · `timer`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `duration: number` | `controls.Timer1.duration = 2` | Length in whole seconds. Setting 1 to 86400 resets the timer. |
| `readonly remaining: number` | `controls.Timer1.remaining` | Seconds left, rounded up. |
| `readonly running: boolean` | `controls.Timer1.running` | True while the timer is running. |
| `readonly name: string` | `controls.Timer1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Timer1.kind` | The type of this object. |

| Method | Example | Description |
|---|---|---|
| `start(): void` | `controls.Timer1.start()` | Start or resume counting. |
| `pause(): void` | `controls.Timer1.pause()` | Stop counting and keep the time left. |
| `reset(): void` | `controls.Timer1.reset()` | Stop and return to the beginning. |
| `toggle(): void` | `controls.Timer1.toggle()` | Pause a running timer or start a stopped one. |
| `inspect(): Record<string, unknown>` | `controls.Timer1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onFinish` | When finished | — |
| `onTick` | Every second | — |
| `onStart` | When started | — |
| `onPause` | When paused | — |
| `onReset` | When reset | — |

<a id="control-toggle"></a>

## Toggle · `Toggle1`

Switch a setting on or off.

`kind` · `toggle`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: boolean` | `controls.Toggle1.value = true` | True when switched on. Set it to false to switch off. |
| `visible: boolean` | `controls.Toggle1.visible = false` | Set to false to hide this control or true to show it. |
| `fontName: string` | `controls.Toggle1.fontName = "Georgia-Bold"` | Font name from Appearance. Use an empty string for Rounded. |
| `fontSize: number` | `controls.Toggle1.fontSize = 22` | Size in canvas points from 6 to 144. Use 0 for automatic sizing. |
| `labelColor: string` | `controls.Toggle1.labelColor = "#173152"` | Label color as a name or hex code. Use an empty string for automatic contrast. |
| `readonly name: string` | `controls.Toggle1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Toggle1.kind` | The type of this object. |
| `x: number` | `controls.Toggle1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Toggle1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Toggle1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Toggle1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Toggle1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Toggle1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Toggle1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Toggle1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Toggle1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Toggle1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Toggle1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Toggle1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `toggle(): boolean` | `controls.Toggle1.toggle()` | Switch between true and false and return the new state. |
| `show(): void` | `controls.Toggle1.show()` | Show the control again. |
| `hide(): void` | `controls.Toggle1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Toggle1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Toggle1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Toggle1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Toggle1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Toggle1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Toggle1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Toggle1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Toggle1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: boolean`, `event.previousValue: boolean`, `event.source: string` |
| `onCheck` | When checked | `event.value: boolean` |
| `onUncheck` | When unchecked | `event.value: boolean` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-turtle"></a>

## Turtle · `Turtle1`

Guide a turtle that draws a line as it walks.

`kind` · `turtle`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `visible: boolean` | `controls.Turtle1.visible = false` | Set to false to hide this control or true to show it. |
| `penX: number` | `controls.Turtle1.penX = 2` | Horizontal drawing position, measured from the left. |
| `penY: number` | `controls.Turtle1.penY = 2` | Vertical drawing position, measured from the top. |
| `heading: number` | `controls.Turtle1.heading = 2` | Drawing direction in degrees. 0 points right and 90 points down. |
| `readonly name: string` | `controls.Turtle1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Turtle1.kind` | The type of this object. |
| `x: number` | `controls.Turtle1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Turtle1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Turtle1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Turtle1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Turtle1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Turtle1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Turtle1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Turtle1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Turtle1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Turtle1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Turtle1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Turtle1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `forward(distance: number, color?: string): void` | `controls.Turtle1.forward(30)` | Draw forward by this many points. Add a color as a second argument if you like. |
| `turn(degrees: number): void` | `controls.Turtle1.turn(90)` | Turn clockwise in degrees. Use a negative angle to turn left. |
| `circle(x: number, y: number, radius: number, color?: string): void` | `controls.Turtle1.circle(40, 40, 20, "blue")` | Draw a filled circle using center x, center y, radius and color. |
| `rect(x: number, y: number, width: number, height: number, color?: string): void` | `controls.Turtle1.rect(10, 10, 60, 30, "teal")` | Draw a rectangle with x, y, width, height and color. |
| `line(x1: number, y1: number, x2: number, y2: number, color?: string): void` | `controls.Turtle1.line(0, 0, 80, 60, "purple")` | Draw from the first x, y pair to the second in the chosen color. |
| `write(text: string \| number \| boolean, x: number, y: number, color?: string): void` | `controls.Turtle1.write("⭐", 40, 40, "black")` | Draw text at x, y in the chosen color. |
| `clear(): void` | `controls.Turtle1.clear()` | Erase the drawing. The pen keeps its position and direction. |
| `show(): void` | `controls.Turtle1.show()` | Show the control again. |
| `hide(): void` | `controls.Turtle1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Turtle1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Turtle1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Turtle1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Turtle1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Turtle1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Turtle1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Turtle1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Turtle1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onDrag` | While dragging (x, y) | `event.x: number`, `event.y: number` |
| `onTap` | When tapped | — |
| `onDoubleTap` | When double-tapped | — |
| `onHold` | When long-pressed | — |
| `onTouch` | When touched (x, y) | `event.x: number`, `event.y: number` |
| `onRelease` | When released (x, y) | `event.x: number`, `event.y: number` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |

<a id="control-video"></a>

## Video · `Video1`

Choose a movie from Files and play it on the canvas.

`kind` · `video`

**Mini app only**

| Property | Example | Description |
|---|---|---|
| `value: string` | `controls.Video1.value = "Hello"` | The selected file name. Change the file using the player. |
| `visible: boolean` | `controls.Video1.visible = false` | Set to false to hide this control or true to show it. |
| `readonly name: string` | `controls.Video1.name` | The JavaScript name of this object. |
| `readonly kind: string` | `controls.Video1.kind` | The type of this object. |
| `x: number` | `controls.Video1.x = 2` | Left edge in canvas points. Increase to move right. |
| `y: number` | `controls.Video1.y = 2` | Top edge in canvas points. Increase to move down. |
| `readonly width: number` | `controls.Video1.width` | Width before scaling. Set it in Size & position. |
| `readonly height: number` | `controls.Video1.height` | Height before scaling. Set it in Size & position. |
| `scale: number` | `controls.Video1.scale = 2` | Use 1 for the original size or 2 for double. Range 0.01 to 12. |
| `rotation: number` | `controls.Video1.rotation = 2` | Turn clockwise in degrees. Try 90 for a quarter turn. |
| `opacity: number` | `controls.Video1.opacity = 0.5` | Use 0 for transparent, 0.5 for halfway or 1 for solid. |
| `backgroundColor: string` | `controls.Video1.backgroundColor = "#6844E7"` | A color name or hex code, such as "blue" or "#6844E7". |
| `velocityX: number` | `controls.Video1.velocityX = 2` | Horizontal speed in points per second. Negative moves left. |
| `velocityY: number` | `controls.Video1.velocityY = 2` | Vertical speed in points per second. Negative moves up. |
| `gravity: number` | `controls.Video1.gravity = 2` | How much downward speed increases each second. |
| `restitution: number` | `controls.Video1.restitution = 0.5` | Bounce at the canvas edge. Use 0 to stop or 1 to keep full speed. |

| Method | Example | Description |
|---|---|---|
| `show(): void` | `controls.Video1.show()` | Show the control again. |
| `hide(): void` | `controls.Video1.hide()` | Hide the control until another event shows it. |
| `moveTo(x: number, y: number): void` | `controls.Video1.moveTo(40, 80)` | Place the top left corner at x, y on the canvas. |
| `moveBy(dx: number, dy: number): void` | `controls.Video1.moveBy(20, 0)` | Move by a horizontal and vertical distance. Negative values go left or up. |
| `animate(options: AnimationOptions): Promise<void>` | `await controls.Video1.animate({x: 100, duration: 500})` | Glide to a new position, scale or opacity. Duration is in milliseconds. |
| `spin(milliseconds?: number): Promise<void>` | `await controls.Video1.spin(500)` | Turn once clockwise in the given number of milliseconds. |
| `bounce(): Promise<void>` | `await controls.Video1.bounce()` | Hop up and land back in the same place. |
| `shake(): Promise<void>` | `await controls.Video1.shake()` | Wiggle this control from side to side. |
| `fadeIn(milliseconds?: number): Promise<void>` | `await controls.Video1.fadeIn(450)` | Show the control gradually over this many milliseconds. |
| `inspect(): Record<string, unknown>` | `controls.Video1.inspect()` | Read a snapshot of the properties. Tables show the row count. |

| Event | When | Fields |
|---|---|---|
| `onChange` | When changed | `event.value: string`, `event.previousValue: string`, `event.source: string` |
| `onShow` | When shown | — |
| `onHide` | When hidden | — |
