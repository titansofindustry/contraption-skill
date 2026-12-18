import AppKit
import CoreImage.CIFilterBuiltins
import SwiftUI

// Read from the parent bridge's private pipe. Closing this window revokes access.
let dutch = Locale.preferredLanguages.first?.hasPrefix("nl") == true
func tr(_ en: String, _ nl: String) -> String { dutch ? nl : en }

struct PairView: View {
  let invitation: String?
  var code: String = ""
  @State private var copied = false

  var body: some View {
    VStack(spacing: 16) {
      Image(systemName: invitation == nil ? "checkmark.shield.fill" : "ipad.and.iphone")
        .font(.system(size: 38)).foregroundStyle(.purple)
      if let invitation {
        Text(tr("Connect to Contraption", "Verbind met Contraption")).font(.title.bold())
        Text(
          tr(
            "On iPad, open Settings → Connections → Connect to Mac. Enter this code within two minutes.",
            "Open op je iPad Instellingen → Verbindingen → Verbind met Mac. Voer deze code binnen twee minuten in."))
        Text(verbatim: "\(code.prefix(5)) \(code.suffix(5))")
          .font(.system(size: 36, weight: .bold, design: .monospaced))
          .textSelection(.enabled).foregroundStyle(.purple)
        let filter = CIFilter.qrCodeGenerator()
        let _ = filter.message = Data(invitation.utf8)
        if let qr = filter.outputImage, let image = CIContext().createCGImage(qr, from: qr.extent) {
          Image(decorative: image, scale: 1).interpolation(.none).resizable()
            .frame(width: qr.extent.width * 4, height: qr.extent.height * 4)
            .padding(18).background(.white, in: .rect(cornerRadius: 18))
        }
        Button(copied ? tr("Copied", "Gekopieerd") : tr("Copy invitation", "Kopieer uitnodiging")) {
          NSPasteboard.general.clearContents()
          NSPasteboard.general.setString(invitation, forType: .string)
          copied = true
        }.controlSize(.large)
        Text(
          tr(
            "Keep the invitation private. Close this window to cancel.",
            "Houd de uitnodiging privé. Sluit dit venster om te annuleren.")
        )
        .font(.callout).foregroundStyle(.secondary)
      } else {
        Text(tr("Connected", "Verbonden")).font(.title.bold())
        Text(
          tr(
            "Your agent can read one design and propose edits. Review each change on your iPad.",
            "Je agent kan één ontwerp lezen en wijzigingen voorstellen. Bekijk elk voorstel op je iPad."
          ))
        Button(tr("Disconnect", "Verbreek verbinding")) { NSApp.terminate(nil) }
          .buttonStyle(.borderedProminent).controlSize(.large)
      }
    }.multilineTextAlignment(.center).padding(28).frame(width: 390)
      .fontDesign(.rounded).tint(.purple)
  }
}

private final class PairDelegate: NSObject, NSApplicationDelegate {
  func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
}

private let app = NSApplication.shared
private let delegate = PairDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
guard let invitation = readLine(), invitation.hasPrefix("contraption-v1:"),
  let code = readLine(), code.count == 10,
  let encoded = readLine(), let record = Data(base64Encoded: encoded),
  let port = Int32(invitation.split(separator: ":")[2])
else { exit(1) }
private let service = NetService(
  domain: "local.", type: "_ct-mcp._tcp.", name: "Contraption-" + UUID().uuidString, port: port)
service.setTXTRecord(NetService.data(fromTXTRecord: ["v1": record]))
service.publish()
private let window = NSWindow(
  contentViewController: NSHostingController(rootView: PairView(invitation: invitation, code: code)))
window.title = "Contraption"
window.styleMask = [.titled, .closable]
window.isReleasedWhenClosed = false
window.center()
window.makeKeyAndOrderFront(nil)
app.activate(ignoringOtherApps: true)
DispatchQueue.global().async {
  if readLine() == "paired" {
    DispatchQueue.main.async {
      service.stop()
      window.contentViewController = NSHostingController(rootView: PairView(invitation: nil))
    }
    _ = readLine()
  }
  DispatchQueue.main.async { NSApp.terminate(nil) }
}
app.run()
service.stop()
