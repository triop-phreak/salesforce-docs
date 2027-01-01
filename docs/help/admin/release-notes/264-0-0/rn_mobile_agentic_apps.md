---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 241fd139fb3ab18219116895106638a4599bb1e3beae82e36820028e78c27e67
title: Create Native Mobile Apps for Employees and Customers with Agentforce (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mobile_agentic_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_agentic_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 665bd6ac8defc834c7751326df6a2396020d31009c252dd16806327c5200ecb7
description: "Skip months of development and design work: Describe the app that you want, using natural language, and Agentforce builds a mobile app for you. Quickly build apps for your employees or for your customers, by using natural language prompts. Design and preview the layout, publish to the App Store and Google Play, and analyze usage, all in one connected flow."
products:
  - Cross Cloud
release: "264"
---
# Create Native Mobile Apps for Employees and Customers with Agentforce (Generally Available)

Skip months of development and design work: Describe the app that you want, using natural language, and Agentforce builds a mobile app for you. Quickly build apps for your employees or for your customers, by using natural language prompts. Design and preview the layout, publish to the App Store and Google Play, and analyze usage, all in one connected flow.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This feature was available as a limited release, and is generally available the week of October 12, 2026.

**How:** To get started, enable Agentic Mobile Apps in Setup, and describe the app you want to build with Agentforce. Here's an overview of how Agentic Mobile Apps works.

After you answer a few clarifying questions, Agentforce builds an app with screens that you can customize, either manually or with the help of Agentforce.

![Agentic Mobile Apps in Salesforce Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/mobile/ama_setup.png)

For a customer-facing app, select which Experience Cloud site the app is based on, so that it draws on your existing content and data. From there, refine the layout and components in the Design stage, and describe the changes you want in the Agentforce panel, and even add Figma designs as a starting point.

![Mobile designer showing screens build using Agentforce.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/mobile/ama_designer.png)

For the first time, creating mobile apps in Salesforce happens in three connected stages:

- **Design:** Lay out screens, add components, and shape the experience, guided by natural language. Refine the layout with prompts or drag components directly to the canvas and preview the app. Preview the app before going live.
- **Publish:** Push your app to the people who need it through the built-in iOS and Android publishing flows for the App Store and Google Play.
- **Analyze:** See how your app is used and where it makes an impact, so you can keep improving it.

- **[Load Records Gradually with the Dynamic List's Load More Button](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_ama_load_more.htm&release=264.0.0&type=5)**  
    Keep your Dynamic List components fast and manageable by showing records in batches. New Dynamic Lists display 10 records at a time, with a **Load More** button that shows the next 10 records until all records appear. You can also filter search results by different fields to narrow down what appears in the list.
- **[View and Act on Records in Split View on Tablets](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_ama_tablet.htm&release=264.0.0&type=5)**  
    Agentic Mobile Apps display records in a primary and secondary pane on tablet and foldable devices in landscape orientation. Select a record in the primary pane to see its details in the secondary pane. If a tab is mapped to a web page, it opens in the primary pane.
- **[View and Edit Full Records from Your Agentic Mobile App](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_ama_records.htm&release=264.0.0&type=5)**  
    Give your users full record access without leaving your custom app. Add a Navigate action to any row or component in App Designer, and users with the right permissions can view or edit a record right from a custom list or screen.
- **[Open Agentic Mobile Apps Designer from the App Launcher](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_ama_app_launcher.htm&release=264.0.0&type=5)**  
    Open the Agentic Mobile Apps designer directly from the App Launcher instead of navigating through Setup. The designer tile appears for users with the View Setup and Customize Application permissions.
- **[Upload Custom Icons for Your Agentic Mobile Apps](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_ama_custom_icons.htm&release=264.0.0&type=5)**  
    Add your own icons to tab bars, components, and toolbars when the standard icon library doesn't match your brand or app needs. Upload a PNG icon directly from the icon selector, and it's available anywhere icons are used in that app. Icons show consistently on both iOS and Android, with a fallback icon in place if a custom icon fails to load.
- **[Give Your Agentic Mobile App Users a Dark Mode Option](https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_ama_dark_mode.htm&release=264.0.0&type=5)**  
    Turn on dark mode for your app in App Designer, and your users choose how they see it: light, dark, or matching their device settings. Better contrast in low light means less eye strain and a more polished, modern feel.

#### See Also

- [_Salesforce Help_: Agentic Mobile Apps](https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_agentic_mobile_apps_overview.htm&language=en_US)