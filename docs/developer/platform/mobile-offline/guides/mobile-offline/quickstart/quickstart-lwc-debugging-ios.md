---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f11f9e40cdfdca4929a8e08bf7f06ab370190f698e7abe2bf1c50f5ea5d53a78
title: Debug in iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/quickstart/quickstart-lwc-debugging-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-debugging-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de62d11bb1976534183047fba923e19016d492e1ec9a6151efc9e9b04b9e081a
products:
  - Mobile App
---

# Debug in iOS

Connect Safari Web Inspector on your desktop to the WebView in the Field Service mobile app where your LWC is running.

**note:** Debugging in iOS currently only works with Big Sur or later, and requires using the Safari Technology Preview browser.

1.  Launch Safari on your desktop.

2.  Select **Safari** | **Preferences**.

3.  Select **Advanced**.

4.  Enable **Show Develop menu in menu bar**. Close the Preferences panel.

5.  Select **Develop** | **Simulator - device - version**, where the Simulator is the one that you’ve opened with the Field Service app for testing your new Lightning web component.

A window appears that shows the Safari Web Inspector developer tools connected to your simulator. You can use these tools and standard web development techniques to refine and improve your component.

![Safari Web Inspector connected to the Field Service mobile app on iOS, running our sample LWC](https://developer.salesforce.com/media/mobile-offline/qs_debugging_safari_web_inspector.png)

See [Apple Web Development Tools](https://developer.apple.com/safari/tools/) for additional information about the Web Inspector and how to use it.
