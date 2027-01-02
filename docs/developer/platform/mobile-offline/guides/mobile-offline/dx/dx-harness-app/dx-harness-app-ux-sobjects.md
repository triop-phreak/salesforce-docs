---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aa77b2cf4323ff3a7f73638e444152a1ee0fef5c4651297b9512ea51c412538
title: Test Harness SObjects Tab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-ux-sobjects.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-ux-sobjects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ee2a07ae8bedef6635ad2ac8a23ad468997643bbc81320d5071e2f8f38a5161
products:
  - Mobile App
---

# Test Harness SObjects Tab

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

The SObjects tab of the Test Harness app is a developer-centric tool for examining Salesforce records, and the actions available on them.

The **SObjects** tab presents a plain list of the objects defined in your org. This list is driven by org metadata, and presents an unfiltered list of all of your objects. This list includes some objects that normally don’t make sense in the context of the Test Harness app. For example, tapping the **Apex Classes** item displays an error.

Use the search field to filter the list to specific objects you’re interested in working with. Tap an object name to see a list of records of that object type.

![SObjects tab of the Test Harness app, showing a list of objects in an org](https://developer.salesforce.com/media/mobile-offline/dx_harness_sobjects_tab.png)

![SObjects tab of the Test Harness app, showing a list of Account records in an org](https://developer.salesforce.com/media/mobile-offline/dx_harness_sobjects_accounts_list.png)

![SObjects tab of the Test Harness app, showing Account record actions](https://developer.salesforce.com/media/mobile-offline/dx_harness_sobjects_account_record.png)

When you tap to view a record, minimal record data is displayed. The focus of this view is the list of actions available on the record. Tap an action to run it.

The list of actions are **all** of the LWC-based quick actions defined for the object, whether the actions have been added to the object’s page layout or not. This makes the **SObjects** tab record view a great way to quickly view new quick actions under development, without the ceremony of adding them to a page layout, or the risk of appearing to users in your org before they’re completed. In contrast, the record view available in **My Offline Records** presents a more end-user oriented view, and displays only the actions you’ve added to the object’s page layout.
