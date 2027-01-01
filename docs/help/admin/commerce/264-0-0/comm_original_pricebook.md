---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fab4ced4e0d5e7b7ca7ed62532c6cfa51d19989499cccef0be392e674ebe2ad0
title: Set Up a Strikethrough Price Book to Highlight Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_original_pricebook.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_original_pricebook.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74db62bf54b6ceec44278f6aad5f2b258138990dbab4095a4eb8ed2048c8493c
description: To highlight a discount that you granted to a buyer, you can show a strikethrough price next to the negotiated price. It’s called a strikethrough price because the value is shown with a line through it. The strikethrough price is the product’s original price or manufacturer’s suggested retail price (MSRP). The strikethrough price book is automatically created with your B2B Commerce store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up a Strikethrough Price Book to Highlight Discounts

To highlight a discount that you granted to a buyer, you can show a strikethrough price next to the negotiated price. It’s called a strikethrough price because the value is shown with a line through it. The strikethrough price is the product’s original price or manufacturer’s suggested retail price (MSRP). The strikethrough price book is automatically created with your B2B Commerce store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Merchandising** | **Pricing**.
3. Select the strikethrough price book that’s automatically generated when you create your store.
    
    To designate a different price book as your strikethrough price book, select your store from the Store dropdown, store page and select **Settings** | **Store**. On the **General Settings** tab, update the **Price Book for Original Price**.
4. Add entries for the products that require a strikethrough price.
5. Save your changes.

A few things to keep in mind when creating strikethrough pricing:

- When an original price is the same or lower than the negotiated price, only the negotiated price is shown.
- The prices you add to the price book for original prices are the full price of the product or the price that is displayed with a strikethrough. You can update a new or sale price in the store or buyer group price book.
- A product added to the strikethrough price book must have an entry in the store or buyer group price book.
- Strikethrough price is also known as List Price and is stored on the CartItem.ListPrice field when using default Cart Calculator implementations.

#### See Also

- [Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_pricebooks.htm&release=264.0.0&type=5 "B2B Commerce offers two pricing models: standard pricing and advanced pricing. Advanced pricing doesn’t replace standard pricing. Instead, advanced pricing adds capabilities to standard pricing. If you use advanced pricing, you set up price books just as you do for standard pricing. When you enable advanced pricing, it’s enabled for all stores in your org. Compare the two approaches to choose the model that best fits your store's pricing needs.")