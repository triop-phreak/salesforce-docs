---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eda84a7d897286a0e9aa7a3da76a0faaf89f7fde07bd87b18827f708af8c1b91
title: Considerations for Setting Prices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/products_considerations_for_setting_prices.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.products_considerations_for_setting_prices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71e90839581f215fd4cb454df26e0c3f540e59976c1bce6dac58634aea13fd5a
description: If you’re an admin or a sales operations manager, consider key points before you set prices for your products in Salesforce.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Setting Prices

If you’re an admin or a sales operations manager, consider key points before you set prices for your products in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Products, product schedules, price books, and quotes available in: both Salesforce Classic and Lightning Experience</td><td class="slds-cell-wrap" style="vertical-align:top;">Orders available in Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Products, product schedules, price books, and orders available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td><td class="slds-cell-wrap" style="vertical-align:top;">Quotes available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

- The following price types are available.
    - A standard price is the default price that you associate with a product. It’s automatically included in your standard price book.
    - A list price is the custom price that you associate with a product in a custom price book. For example, you can maintain one set of prices for domestic orders and another for international orders.
    - Sales prices are the actual prices that sales reps specify for the products that they add to opportunities and quotes. Sales prices can be the same as the list prices from the price book that’s used for the opportunity or quote, or they can include discounts or other modifications.
- Before you can add a new product to an opportunity, quote, or custom price book, add a standard price to the product, and mark it as active. This pricing is the default pricing of the product.
- Before you can assign list prices for products, create custom price books. List prices are available to use when you add products to an opportunity or quote from a custom price book.
- To represent the price, for example, $100.00, enter 100 or 100.00, with or without the $ symbol.
- You can expand the format of your price fields to up to eight decimal places. To change your decimal place settings, contact Salesforce.

## Considerations When Using the Salesforce Classic User Interface

- You can add standard or list prices only through the multiline add pages (the Add Standard Price page and the Add List Price page). These pages don’t support custom fields. To add standard or list prices and populate custom fields, add the price book entry via the multiline add pages, navigate to the Price Book Entry Edit page for the added record, and then update the custom fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note This consideration doesn’t affect price book entries that were created or edited by using Data Loader or the API.
- If the price book entry contains required custom fields, you can’t create price book entries in the user interface. You can create these price book entries only by using Data Loader or the API.
- You can edit prices in either of the following locations.
    - The multiline edit pages (the Edit Standard Price page and the Edit List Price page)
    - The Price Book Entry Edit page