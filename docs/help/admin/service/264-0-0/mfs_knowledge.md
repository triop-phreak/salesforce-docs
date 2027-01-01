---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7afcc6b3a7421a4048154711edde1d0e386dd036cf1b27b815dbe9e94f97b515
title: View Knowledge Articles in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_knowledge.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_knowledge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 358bcec58b5cad8bccbc04d0f5c45a1c1332c2eab4b2d1310eca042ab984e38d
description: Knowledge articles can be attached to work orders, work order line items, and work types to share product specs, instructions, and guidelines with your team.
products:
  - Field Service
release: "264"
---
# View Knowledge Articles in the Field Service Mobile App

Knowledge articles can be attached to work orders, work order line items, and work types to share product specs, instructions, and guidelines with your team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## Letting App Users View Knowledge Articles

To let Field Service mobile app users view knowledge articles:

- Ensure you have Salesforce Knowledge set up in your org.
- Add the Articles related list to work order and work order line item page layouts.

## Viewing Articles in the App

To view the Articles related list on a work order, tap **Related** in the work order carousel. Tap the name of an article to view it. The Knowledge card in the work order overview screen also shows articles attached to the work order or work order line item.

## Limitations

- (iOS only) If images in knowledge articles are hosted outside of Salesforce, they display normally. Images uploaded to Salesforce don’t load correctly. As an alternative, we recommend using an image link that users can open themselves. You can avoid this issue by selecting the option to use POST requests for cross-domain sessions. Find this option on the **Session Settings** page in Setup.
- (iOS only) Some knowledge articles of supported UI languages, such as Japanese, don't show in the Field Service mobile app.
- (Android only) The Knowledge Article action isn’t visible on the Work Order Overview screen. View knowledge articles using the related list.
- (Android only) In Knowledge Article details, field names such as Title don’t display on Android devices.
- If a device is running in any of Salesforce’s 26 supported languages, the app automatically translates knowledge articles to that language. If the device isn’t running in a supported language, no knowledge articles are shown.
- Settings for optimized images are supported in files uploaded in mobile flows, but aren’t applied to images uploaded in the Chatter Feed.
- (iOS only) If a knowledge article is updated on desktop, users must log out and log back into the Field Service mobile app to see the changes.

#### See Also

- [Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&type=5&language=en_US)
- [Customize Work Order Settings for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_wo_settings.htm&release=264.0.0&type=5 "To control how your team works with work orders and work types, customize page layouts and assign user permissions.")
- [Set Up Knowledge for Work Orders](https://help.salesforce.com/s/articleView?id=service.fs_work_order_knowledge.htm&release=264.0.0&type=5 "Attach knowledge articles to Field Service work orders, work order line items, and work types to share guidelines and specs with mobile workers in the field. Learn how to customize page layouts to let your team view or manage attached articles, also known as linked articles.")
- [Attach Knowledge Articles to Work Orders or Work Types](https://help.salesforce.com/s/articleView?id=service.fs_attach_articles.htm&release=264.0.0&type=5 "Interact with knowledge articles on Field Service work orders, work order line items, and work types.")