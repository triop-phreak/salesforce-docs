---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90ec6c806f2e2e68e6805bced21f444c15fd6f004fe81873d7ca917d668f25d3
title: Set Up a Standard Price Book
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_standard_pricebook.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_standard_pricebook.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e70744fd5000c7d5fdbfdd13e01044adbff8a8fca6cfe5e2b0cd080b54f3b595
description: All products in your B2B store must be included in the standard price book before you can add them to custom price books for specific stores or buyer groups. You can have only one standard price book.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up a Standard Price Book

All products in your B2B store must be included in the standard price book before you can add them to custom price books for specific stores or buyer groups. You can have only one standard price book.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Merchandising** | **Products**.
3. Select an existing product or create one, and scroll to the Price Books section.
4. Click **Add a Standard Price**.
5. Select **Active**.
6. Select a currency.
    
    For B2B stores, the standard price book contains an entry for every currency that you want to sell an item in. For example, to sell an item in USD and CAD, you make two entries for the same item.
7. In the List Price field, enter the standard price.
    
    You can add any price as the standard list price. When you add the product to a store or buyer group price book, you can change its price. The price in an assigned price book takes priority.
8. Select a currency.
    
    For B2B stores, the standard price book contains an entry for every currency that you want to sell an item in. For example, to sell an item in USD and CAD, you make two entries for the same item.
9. If the currency that you selected is the only currency that you plan to use, click **Save**. To add more currency types for the same product, click **Save & New**.

#### See Also

- [Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_pricebooks.htm&release=264.0.0&type=5 "B2B Commerce offers two pricing models: standard pricing and advanced pricing. Advanced pricing doesn’t replace standard pricing. Instead, advanced pricing adds capabilities to standard pricing. If you use advanced pricing, you set up price books just as you do for standard pricing. When you enable advanced pricing, it’s enabled for all stores in your org. Compare the two approaches to choose the model that best fits your store's pricing needs.")