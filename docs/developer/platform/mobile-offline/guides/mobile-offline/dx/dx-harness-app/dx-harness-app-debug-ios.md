---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdfe9a083dcdabda965a46b7619958912be97856d64ed119cc14bc71d285791d
title: Debug in iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-debug-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-debug-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8384352d38b55f4512c5be31b89385b1886bf150a91fc666f0e4e66e01050728
products:
  - Mobile App
---

# Debug in iOS

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

Follow these steps to attach Safari Web Inspector in your browser to the webview of the Test Harness app.

1.  Launch Safari on your Desktop.

2.  Select **Safari** | **Preferences**.

3.  Select **Advanced**.

4.  Enable **Show Develop menu in menu bar**. Then close the Preferences panel.

    You only need to do this step once for your development system.

5.  Select **Develop** | **Simulator - device - version**, where the Simulator is the one that you’ve opened with the Test Harness app for testing your new Lightning web component.

    A window appears, showing the Safari Web Inspector developer tools connected to your simulator. You can use these tools and standard web development techniques to refine and improve your content.

    ![Web inspector in Safari](https://developer.salesforce.com/media/mobile-offline/dx_harness_inspector.png)

For additional information about the Web Inspector and how to use it, see [Apple Web Development Tools (Apple)](https://developer.apple.com/safari/tools/).
