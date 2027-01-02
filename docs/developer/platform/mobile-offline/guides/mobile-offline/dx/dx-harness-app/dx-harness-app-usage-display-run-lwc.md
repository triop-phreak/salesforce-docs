---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 607afa6c046438a3ab5888803f9929b2193fc91a3f471e9bb7bfb2c710233872
title: Display and Run an LWC from a Quick Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-usage-display-run-lwc.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-usage-display-run-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01210f0f6454d8caff040716ae856041dfb12a94a8c98962feebbc52d27e47d7
products:
  - Mobile App
---

# Display and Run an LWC from a Quick Action

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

During active development, use quick actions in the Test Harness app to launch and test your Lightning web components.

The Test Harness **SObjects** tab displays a list of all of your org’s sObjects. Tap an sObject in the list to display up to 50 of the most recently viewed records for the selected sObject.

**tip:** If the list is empty, log in to the org with the same user and view a few sample records you wish to test with. Those records are added to the Most Recently Viewed list in Salesforce. Return to Test Harness and access the sObject again by tapping on it. The recently viewed records appear in the list.

When you tap a record, you’re presented with all of the LWC-based Quick Actions that are defined in **Buttons, Links, and Actions** in Setup for the selected sObject. Tap a Quick Action to launch the LWC.

**See Also**

- [Test Harness SObjects Tab](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-ux-sobjects.md)
