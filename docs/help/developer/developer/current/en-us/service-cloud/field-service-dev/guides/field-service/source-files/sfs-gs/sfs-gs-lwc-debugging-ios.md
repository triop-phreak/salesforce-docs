---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ef1b67696359cece8c4126512e7cd708ffe7179f4ff6d8d270e6911ea19fbba
title: Debug in iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/sfs-gs/sfs-gs-lwc-debugging-ios.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/sfs-gs-lwc-debugging-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a790478c0d67603999c9cb86e1b09bd3ed314f6d8faa12cbab9c3b11938eba72
products:
  - Field Service
---

# Debug in iOS

Connect Safari Web Inspector on your desktop to the WebView in the Field Service mobile app where your LWC is running.

**note:** Debugging in iOS currently only works with Big Sur or later, and requires using the Safari Technology Preview browser.

1.  Launch Safari on your desktop.

2.  Select **Safari** | **Preferences**.

3.  Select **Advanced**.

4.  Enable **Show Develop menu in menu bar**. Close the Preferences panel.

5.  Select **Develop** | **Simulator - _device_ - _version_**, where the Simulator is the one that you’ve opened with the Field Service app for testing your new Lightning web component.


A window appears that shows the Safari Web Inspector developer tools connected to your simulator. You can use these tools and standard web development techniques to refine and improve your component.

![Safari Web Inspector connected to the Field Service mobile app on iOS, running our sample LWC](https://developer.salesforce.com/media/field-service-dev/qs_debugging_safari_web_inspector.png)

See [Apple Web Development Tools](https://developer.apple.com/safari/tools/) for additional information about the Web Inspector and how to use it.

