---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39daea7b2529a614d52560784c6890505624326e91a71937bfdc55630a863d89
title: Cancel Assets with the Managed Asset Viewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_cancel_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_cancel_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 350eb15a23c1ca8733285e7b5f85bb7a0a43794ee20d0df7b4aa17601f2859e9
description: To optimize revenue and manage your product lifecycle, use the asset lifecycle cancellation action to terminate purchased products. The Managed Asset viewer on your Account or Contract page helps you to initiate cancellations and make sure that your records accurately reflect your business relationships.
products:
  - Revenue Cloud
release: "264"
---
# Cancel Assets with the Managed Asset Viewer

To optimize revenue and manage your product lifecycle, use the asset lifecycle cancellation action to terminate purchased products. The Managed Asset viewer on your Account or Contract page helps you to initiate cancellations and make sure that your records accurately reflect your business relationships.

## Prerequisites

Before you begin:

1. Add the Managed Asset Viewer component to your preferred page layouts, such as the Account page layout.
2. Add the Assets related list to the Account or Contracts page to show the Managed Assets list.
3. To complete asset cancellations in Managed Assets, add the component to the Contracts page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If the Create Quotes Without a Related Opportunity setting is true, creating a related opportunity is optional. If the setting isn’t true, the system creates an opportunity for a new cancellation quote. When you use the Contracts page layout, the system automatically adds the contract number to the cancellation quote or order. See [Enable Quote Creation Without a Related Opportunity](https://help.salesforce.com/s/articleView?id=sales.cpq_quotes_without_opportunities.htm&type=5&language=en_US).

You can’t initiate a transaction with an earlier start date when an asset that has a future-dated amend, renew, or cancel transaction. If a cancellation quote line item contains a negative delta quantity, the system calculates the total price based on prior asset sale prices. For assets consisting of multiple prior sales transactions, the system computes the total price based on a Last In First Out strategy.

### Cancel Assets

1. From the App Launcher, find, and select **Accounts**.
2. Click an account name in the Accounts list view.
3. Under Managed Assets, select the checkbox in the Asset Name column for the asset that you want to update. For bundled assets, select the parent asset instead of the child asset.
4. Select **Cancel**.
5. Select the cancellation date by using the calendar and click Submit.
    
    The system creates a cancellation quote or order.
6. Review your cancellation request and save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

![Use the Managed Assets transaction line editor's new Amend, Renew, and Cancel buttons to create new transactions to update assets.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_managed_assets_tlt.png)