---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9fc11b8b4c91b1a8c36d16d60761bb08f9408ab486d069c5d5b3cdb18d4dd7c
title: Options for Displaying Product Variation Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_var_group_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd9da27e8e37b330612797ab656ea55f41f49ed9f266528b2313b2be34fa2502
description: Configure how to display product search results on your B2B store’s Product List page. You can show all the variations of the parent product, show only the parent product, or show only the best match.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Options for Displaying Product Variation Search Results

Configure how to display product search results on your B2B store’s Product List page. You can show all the variations of the parent product, show only the parent product, or show only the best match.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A product can be simple, without any variations, like a tool. Or a product can have many variations, like an item of clothing, with each variation having its own SKU. For example, your store offers one-size-fits-all gardening gloves in one color. The gloves are a simple product without variations. You also sell shirts that come in sizes from XS to XL and several colors. Each color-size combination, such as red XS or blue XL, is a product variation, and each has its own SKU.

Let’s say someone is shopping for gloves and a shirt. You have these options for how to show product search results.

- Show all product variations—You show simple products and each variation product individually. When the buyer searches for gloves shirt, the results page shows one pair of one-size-fits-all gloves and each color-size shirt combination.
- Show parent product only—You show simple products and variation parent products on the initial results page. When the buyer searches for gloves shirt, the results page shows one pair of one-size-fits-all gloves, a simple product, and one shirt, the variation parent product. On the shirt parent product, buyers click a button or link that takes them to a detail page that shows all the color-size combinations.
- Show best match product only—You show the best matching product on the initial results page. When the buyer searches for white gloves XL blue shirt, the results page shows products available that best match the search terms, such as a pair of one-size-fits-all gardening gloves, and an XL blue shirt.
- Show group by attributes -You group products by specific attributes, such as size or color. If you group by the color attribute, when a customer searches for a product, they see one product listing for each color. All size variations of that color are grouped under that single product. For example, if a buyer searches for `shirt`, they see one product listing for each color of the shirt. Clicking on one of the colors takes them to a page showing all available sizes in that color. To select which attribute to group by, see [Create Attributes for Product Variations in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_config_att_set.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important Pay close attention to naming conventions for parent products and their variation products. If you opt to display only the parent product, the results show the parent product name. If you choose to show only the best match, the results display either the variation product name or the parent product name, depending on which result best matches the shopper’s search. If you’re showing all the variations of the parent product, the results display the names of all the variation products .

#### See Also

- [Product and Variation Naming Guidelines](https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_prod_variation_naming.htm&release=264.0.0&type=5 "Help customers find what they’re searching for in your B2B store by using these naming guidelines.")
- [Connect a Parent Product to Its Variations on Your B2B Store’s Search Result Page](https://help.salesforce.com/s/articleView?id=commerce.comm_var_group_setup_results_layout.htm&release=264.0.0&type=5 "To make it easier for buyers to find product variations, include a link under the parent product on the Product List page. The link takes buyers directly to the variations associated with the parent product.")