---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc9ccb307eaac2a9746fb35a0e1c7a5096ca88c25ffb2b614be0095adac4b522
title: Debug in Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-debug-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-debug-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7835bd2b2836017ce830bc7c731dad0286dec06cc3e10cc35c230bff75b20cac
products:
  - Mobile App
---

# Debug in Android

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

Follow these steps to attach Chrome DevTools in your browser to the webview of the Test Harness app.

1.  On your emulated Android device, open the **Settings** app.

2.  Enter `About emulated device` into the search bar, and tap the result titled **About emulated device**.

3.  Scroll to the bottom of the page and tap **Build number** seven times. The message “You are now a developer!” appears after the seventh tap, meaning that [developer mode](https://developer.android.com/studio/debug/dev-options#enable) is enabled for the emulator.

    You only need to do this step once for each emulated device you use for development.

4.  Launch Chrome on your desktop. In the location bar, enter `chrome://inspect/#devices`.

5.  Select **Inspect** for the WebView under the Remote Target emulator you’re using.

    A window appears containing your emulator with Chrome DevTools connected to it. You can use Chrome DevTools to inspect the LWC element, set breakpoints, and see the console output. You can use standard web development techniques for working with HTML, CSS, and JavaScript to run, test, debug, and improve your LWC.

    ![Web browser debugger view, with console output on one side and page elements on the other](https://developer.salesforce.com/media/mobile-offline/dx_harness_debug_webview.png)

For additional information on the basics of debugging with Chrome Developer Tools, see [Remote debugging WebViews (Google)](https://developer.chrome.com/docs/devtools/remote-debugging/webviews/).

For a deeper dive on debugging JavaScript in an embedded WebView of an Android mobile app, see [Debugging embedded JavaScript in an Android app using Chrome DevTools](https://engineering.salesforce.com/debugging-embedded-javascript-in-an-android-app-using-chrome-devtools-8553864ee09c).
