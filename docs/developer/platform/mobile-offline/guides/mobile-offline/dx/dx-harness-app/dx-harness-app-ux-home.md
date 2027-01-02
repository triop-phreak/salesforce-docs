---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 379c7bfa20d2ed78a2d86a286363a8f057b49e755b7e272cd420638cb42e5ac2
title: Test Harness Home Tab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-ux-home.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-ux-home.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a8b6902bbe491ed31ed6c82cb0315cd6f3d758dfea22b4067be67c8d6704ba8
products:
  - Mobile App
---

# Test Harness Home Tab

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

The Home tab of the Test Harness app is your home base for using the tool in your daily development activities. This screen is where you start from after you log into Salesforce with the app. It provides direct access to the most essential tools in Test Harness.

The Home tab is organized as a series of cards. Scroll to the card with the feature or tool you want to use. Some cards offer controls right on the card itself, while others lead you to secondary screens when you tap on them.

Test Harness comes with a predefined set of cards on the **Home** tab. Cards, such as **My Offline Records**, have a static user interface. Others, such as **Global Actions**, are controlled by metadata, and can be configured in Setup in your org.

## My Offline Records

The **My Offline Records** card matches the same card in the Offline App in Salesforce Mobile App Plus.

**note:** Your organization must purchase and license Salesforce Mobile App Plus in order to use the enhanced features. Contact your Salesforce sales rep for more information.

**My Offline Records** allows you to inspect the records that are primed by the Offline Briefcase assigned to your user. You can navigate into the list of objects that are included in the briefcase, and further into specific records.

The record view available in **My Offline Records** matches what your users see when using the Salesforce Mobile app in offline mode. That is, the view is driven by your org’s metadata for page layouts, the way non-developers see them. For example, you see only the record-specific quick actions that are added to the page layout for the object, and each quick action has the icon you’ve defined for it. In contrast, when you view records in the developer-centric **SObjects** tab, **all** LWC-based quick actions defined for the object are displayed in a list, without icons.

## Global Actions

This card displays quick actions that you’ve added to a global publisher layout in your org. This makes it quick and easy to test global actions you’re working on. See [Add Actions to Global Publisher Layouts](https://help.salesforce.com/s/articleView?id=platform.customizing_global_publisher_layouts.htm&type=5) in the Salesforce Help for details of how to add your global actions to a publisher layout.

## Recently Viewed Records

The **Home** tab displays the most recently accessed Account records in this card. The list is driven by activity, real record views in Salesforce—not viewing them in Test Harness. If you don’t see the records you expect to see, view Salesforce in your desktop browser, and visit records of the appropriate type there. Then return to the Test Harness app, where you can pull-to-refresh to see an updated list of recently viewed records.
