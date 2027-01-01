---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd327725f8dbb5ec889602cca5f5a527a5aa5bf363c2af59468f090556ff6e17
title: Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_page_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_page_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0daf46296289b1ce6efd643022fe0fe7e1aaa0de60a67e50e42c832f54def01d
description: A Lightning page is a custom layout that lets you design pages for use in the Salesforce mobile app or Lightning Experience.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Lightning Pages

A Lightning page is a custom layout that lets you design pages for use in the Salesforce mobile app or Lightning Experience.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip Setup with Agentforce can help you work with Lightning pages more efficiently. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [Lightning Pages in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_lightning_pages.htm&language=en_US).

Lightning pages occupy a middle ground between page layouts and Visualforce pages. Like a page layout, Lightning pages allow you to add custom items to a page. However, these items, instead of being fields or Visualforce components, are Lightning components, which allow more flexibility.

The structure of a Lightning page adapts for the device it’s viewed on. The template you choose when creating the page controls how it displays on a given device. The Lightning page’s template divides the page into regions.

![Lightning page regions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lightning_app_builder_templates.png)

Lightning pages are built using Lightning components—compact, configurable, and reusable elements that you can drop into regions of the page in the Lightning App Builder.

You can use a Lightning page to create an app page that you can add to the navigation bar of a Lightning app, which makes it appear when that app is viewed in both Lightning Experience and the Salesforce mobile apps. An app page gives your users quick access to the objects and items that are most important in that app.

You can also use a Lightning page to create a customized Home page for Lightning Experience, or a custom record page for Lightning Experience and the Salesforce mobile app. And if you’ve integrated Salesforce with Microsoft® Outlook® or Gmail™, you can create a custom Email Application pane.

If you have a console app, you can create a Lightning page with pinned regions to let your users view and work with records while navigating between subtabs.

![Lightning pinned region templates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lightning_app_builder_templates_pinned.png)

Lightning pages support these components:

- Standard Components—Standard components are Lightning components built by Salesforce.
- Custom Components—Custom components are Lightning components that you or someone else have created. With some configuration, custom Lightning components can work in the Lightning App Builder.
- Third-Party Components on AppExchange—The AppExchange provides a marketplace for Lightning components. You can find packages containing components already configured and ready to use in the Lightning App Builder.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example This Lightning app page in the Salesforce mobile app has a list view component, a recent items component, and one global action.

![My Deliveries With Data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lab_mobile_delivery_tracker.png)