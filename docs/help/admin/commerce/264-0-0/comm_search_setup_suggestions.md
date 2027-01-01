---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8db53f8662860475ecfbc8d392125a7aa2c6881458fce43cf6e822d97629340
title: Set Up Search Suggestions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_setup_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_setup_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4b7c3aed6d925d0bfe367b38051ac8d83bb8aa926be51f7f915e486b00acba1
description: To enhance the search experience in your B2B store, configure the Search Suggestions section in the Search Box component. You can use the Search Box component to provide search term and product suggestions to your buyers, including recent suggestions and bestselling products.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Search Suggestions

To enhance the search experience in your B2B store, configure the Search Suggestions section in the Search Box component. You can use the Search Box component to provide search term and product suggestions to your buyers, including recent suggestions and bestselling products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Prerequisites

- Turn on Commerce Einstein. See [Enable Commerce Einstein](https://help.salesforce.com/s/articleView?language=en_US&id=commerce.comm_einstein_deploy.htm).
- Turn on Storefront Activity Tracking. See [Enable Storefront Activity Tracking](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_activity_tracking_enable.htm&language=en_US).

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Click **Experience Builder**.
3. In Experience Builder, add the Header - Split Spacing component to the Header section of the page.
4. In the Header - Split Spacing component, select the Search Box component.
5. In the Search Box component, on the Settings tab, in the Search Suggestions section, configure these options.
    
    1. Select **Enable Term Suggestions**.
    2. Select **Enable product and category suggestions**.
    3. (Optional) Enter custom header text for term suggestions, recent search, product suggestions, and bestsellers.
    4. To configure bestselling products, create a category called "Bestseller," assign bestseller products to it, and then enter the category ID in the Bestseller Category ID field. See [Create Product Categories and Subcategories in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_categories_create.htm&language=en_US&type=5).
    
    ![Configure search suggestions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_search_box_page.png)
6. Publish your store.
7. Rebuild the index.
    
    Rebuilding the index makes sure that the suggested products and product images that appear below the search bar match the products on the Product List Page. Regularly rebuilding the index is also important after product updates. See [Enable Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_displayable_fields.htm&language=en_US&type=5).

#### See Also

- [Enable Semantic Search for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_enable_semantic_search.htm&language=en_US)
- [Search Suggestions for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_search_search_suggestions.htm&release=264.0.0&type=5 "Search suggestions offer term and product suggestions, making it easier and faster for buyers to find relevant items.")