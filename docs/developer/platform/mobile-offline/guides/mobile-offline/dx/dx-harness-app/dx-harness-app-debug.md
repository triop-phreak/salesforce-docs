---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 866be2aa392f97593cbc36260a82da19ac34274140727ca7030b5f2936d5c0c9
title: Debug Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-debug.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-debug.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15cf3be0c9c179f15a0d4c213816e4862f3bceeb179d432eac033cdf362246dc
products:
  - Mobile App
---

# Debug Lightning Web Components

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

The best way to develop and debug your Lightning web components is the same way you develop and debug _anything_ built with HTML, CSS, and JavaScript: with the built-in debugging tools in your web browser.

- For debugging on Android, use [Chrome DevTools (Google)](https://developer.chrome.com/docs/devtools/)
- For debugging on iOS, use [Safari Web Inspector (Apple)](https://developer.apple.com/safari/tools/)

Desktop users use Salesforce in a standard web browser. For developers, this makes using the development tools built into those browsers the best way to experience the component code the same way their users do. It also makes it straightforward to use, examine, and debug code while it’s under development. It all happens in the same tool, a standard web browser.

In contrast, mobile users don’t use Salesforce in a browser, desktop or mobile. Instead, they use Salesforce, including the custom components you build, from within a Salesforce mobile app. Your LWCs run inside a web view, which is embedded in the mobile app. Web views don’t have debugging tools built into them, so the process of debugging them is different.

The solution to this challenge is remote debugging. Remote debugging lets you use the exact same development and debugging tools you’re used to—Chrome DevTools or Safari Web Inspector running on your development system—and connect them to the web view running inside a separate mobile app. Remote debugging works whether you’re running your code in the app on a virtual device, or a physical device. While that all might sound complicated, it’s actually simple once you understand the procedure.

- **[Enable Debugging for LWC Developers](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-debug-enable.md)**


    Enable debugging settings for each LWC developer user who needs to use debugging tools while developing their LWCs.

- **[Debug in Android](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-debug-android.md)**


    Follow these steps to attach Chrome DevTools in your browser to the webview of the Test Harness app.

- **[Debug in iOS](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-debug-ios.md)**


    Follow these steps to attach Safari Web Inspector in your browser to the webview of the Test Harness app.
