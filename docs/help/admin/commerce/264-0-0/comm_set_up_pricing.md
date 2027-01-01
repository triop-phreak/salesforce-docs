---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f5da0853e09e4b214d492479724c2e391b47a769bd887c59582fdb1d3538905
title: Set Up Pricing for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_set_up_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 943665a800286f2617427e9cac21340186bdf43ab6af4c9320e3fca1863825c3
description: Select a price book and a pricing strategy. Physical products require a price book entry without a Product Selling Model (PSM) to show pricing on category and search pages. If a product only has a PSM with no base price, the price doesn’t show on the search or category pages.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Pricing for B2B Stores

Select a price book and a pricing strategy. Physical products require a price book entry without a Product Selling Model (PSM) to show pricing on category and search pages. If a product only has a PSM with no base price, the price doesn’t show on the search or category pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**.
3. In the Pricing section, select a value for **Price Book for Original Price** and **Pricing Strategy**.
4. Optionally, click the **Price Check** tab to select a custom provider.

#### See Also

- [Create a Buyer Group or Store Price Book for B2B Commerce Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_pricebooks.htm&release=264.0.0&type=5 "To display prices to your customers, create a buyer group or store price book. You can assign a price book to buyer groups, stores, or both, but you must have at least one. When you assign a price book to a store, any customer who can access the store is eligible for prices within that price book. When you assign a price book to a buyer group, the accounts associated with that buyer group are eligible for prices within that price book.")
- [Set Up a Standard Price Book](https://help.salesforce.com/s/articleView?id=commerce.comm_standard_pricebook.htm&release=264.0.0&type=5 "All products in your B2B store must be included in the standard price book before you can add them to custom price books for specific stores or buyer groups. You can have only one standard price book.")
- [Add a Third-Party Custom Pricing Service Provider](https://help.salesforce.com/s/articleView?id=commerce.comm_add_third_party_pricing_provider.htm&release=264.0.0&type=5 "You can optionally integrate a third-party service for pricing in B2B stores by using AppExchange packages.")