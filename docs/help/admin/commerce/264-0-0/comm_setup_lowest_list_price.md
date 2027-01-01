---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a2449f9923919b8712f781dc3b0adc316aa7f6bbb703d665bc19af01abcb376
title: Set Up Lowest List Price Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_setup_lowest_list_price.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_setup_lowest_list_price.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a462bb4fefefe7f4855fd4df35a95bf58c0ca30f25c889a692e6ce2b69694a31
description: When you announce a promotion or price reduction, a European Union (EU) mandate requires that stores must show the lowest price for a product over the past 30 days. If the original price is displayed and is greater than the list price, the lowest list price also displays. B2B stores must show the lowest price and any price adjustments for guest users but don’t need to show it for logged-in users. For new stores, the Lowest List Price component is included on the Product Details page. For existing stores, you must add the component to the page. After this feature is enabled, you can’t disable it.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Lowest List Price Compliance

When you announce a promotion or price reduction, a European Union (EU) mandate requires that stores must show the lowest price for a product over the past 30 days. If the original price is displayed and is greater than the list price, the lowest list price also displays. B2B stores must show the lowest price and any price adjustments for guest users but don’t need to show it for logged-in users. For new stores, the Lowest List Price component is included on the Product Details page. For existing stores, you must add the component to the page. After this feature is enabled, you can’t disable it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

This rule doesn’t apply to:

- Goods with a short shelf life, such as dairy items.
- Free products or similar promotions, such as buy 2, get 3.
- Users logged in to D2C stores. However, it does apply to guest users.

Deleting a price book or price book entry resets the lowest list price. Manually updating the lowest list price isn’t recommended because it can cause an incorrect value for the lowest unit price and then the store isn’t in compliance with the mandate.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**, and then click **Pricing**.
3. Expand the **Lowest Unit Price (EU Customers Only)** section, and then enable the feature.
4. Set up layout visibility in Salesforce Setup.
    1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select Setup.
    2. From Object Manager, find and select **Price Book Entry**.
    3. Select **Fields & Relationships**.
    4. Click **Set History Tracking**.
    5. Click the **List Price** checkbox and save your changes.
    6. Select **Page Layouts**.
    7. Select **Price Book Entry**.
    8. Drag the Lowest List Price field into Fields in the Price Book Entry Detail section.

#### See Also

- [Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_pricebooks.htm&release=264.0.0&type=5 "B2B Commerce offers two pricing models: standard pricing and advanced pricing. Advanced pricing doesn’t replace standard pricing. Instead, advanced pricing adds capabilities to standard pricing. If you use advanced pricing, you set up price books just as you do for standard pricing. When you enable advanced pricing, it’s enabled for all stores in your org. Compare the two approaches to choose the model that best fits your store's pricing needs.")