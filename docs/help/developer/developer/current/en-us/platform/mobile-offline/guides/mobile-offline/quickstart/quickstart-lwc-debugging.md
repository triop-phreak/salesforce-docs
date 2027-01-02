---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29c69001ef77f88c810a62548ff84c0334d54fcced5772e0b89e9766bfdfa092
title: Debug Lightning Web Components in the Field Service Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/quickstart/quickstart-lwc-debugging.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-debugging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed9ab603c2afe9a8ebfe27a19a77991e63b697a8fc9dfde249b23d66055001ae
products:
  - Mobile App
---

# Debug Lightning Web Components in the Field Service Mobile App

The best way to develop and debug your Lightning web components is the same way you develop and debug _anything_ built with HTML, CSS, and JavaScript: with the debugging tools built into your web browser.

- For debugging on Android, use [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- For debugging on iOS, use [Safari Web Inspector](https://developer.apple.com/safari/tools/)

The rest of this tutorial guides you through connecting your desktop browser’s developer tools to the WebView within the Field Service mobile app. From there, debugging an LWC running on a mobile device is like any other web app debugging session.

- **[Install Local Development Server Plugin](https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-debugging-setup.md)**


    Whether you’re debugging your component for iOS or Android, you must first install the LWC Development Server for mobile.

- **[Debug in iOS](https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-debugging-ios.md)**


    Connect Safari Web Inspector on your desktop to the WebView in the Field Service mobile app where your LWC is running.

- **[Debug in Android](https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-debugging-android.md)**


    Connect Chrome DevTools on your desktop to the WebView in the Field Service mobile app where your LWC is running.
