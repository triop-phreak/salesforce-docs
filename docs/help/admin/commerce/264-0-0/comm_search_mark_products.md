---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 255ec95eebb5ba58cf4b8283fdd3033f1f4220a66bbb677836ee9554d4e43f81
title: Mark Products as Searchable or Not Searchable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_mark_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df3be978cc6146883839599f4b8460395d5b7751f239bdb579b3e9523af427c6
description: After you create your initial search index, all products in the catalog are searchable by default. If you want to make a product not searchable, you can exclude it from search. You can change whether a product is searchable at any time.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Mark Products as Searchable or Not Searchable

After you create your initial search index, all products in the catalog are searchable by default. If you want to make a product not searchable, you can exclude it from search. You can change whether a product is searchable at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

When marking products as searchable or not searchable, keep the following in mind.

- For a product to be searchable, it must also be active.
    
    Each Product Workspace has an Active column. When Active is selected, the product is visible in all the associated stores. For information about changing a product’s active state, see [Use the Product Workspace to Manage and Update Products](https://help.salesforce.com/articleView?id=commerce.comm_product_workspace.htm&language=en_US).
- You mark a product’s search status for individual stores. You can mark a product searchable in one store and make it not searchable in another store.
- Marking a product as not searchable prevents it from being returned in the search results. However, as long as a product is active, it appears in all the associated stores, even if it’s not searchable.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Merchandising** | **Products**.
3. Click the product name that you want to mark as searchable or unsearchable.
4. Scroll down and click **Go to global product record**.
5. On the product page, from the Stores tile, click the row actions menu icon for the store that you want to change.
    
    - To let shoppers with access find the product in a search, select **Mark as Searchable**.
    - To prevent shoppers from finding the product in a search, select **Mark as Not Searchable**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
        
        Note If a product is marked not searchable and Displayable Fields is enabled, direct links to the Product Detail page don’t work. See [Enable Displayable Fields in Commerce (Beta)](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_displayable_fields.htm&language=en_US).

#### See Also

- [Mark Product Fields as Searchable or Not Searchable for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_fields.htm&release=264.0.0&type=5 "Marking fields as searchable helps the search engine index more content, improving search accuracy and relevance in you B2B Commerce store. Avoid marking fields as searchable if the fields contain sensitive information or provide generic data.")
- [Manage Product Search Filters for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_add_filters.htm&release=264.0.0&type=5 "Help customers narrow their search results by managing product search filters in B2B Commerce. Configure filters for standard product fields, such as price and product family, or variation attribute fields, such as size and color. Control how filter values appear to buyers by setting the sort order for each filter.")
- [Configure How to Display Search Results](https://help.salesforce.com/s/articleView?id=commerce.comm_search_display_settings.htm&release=264.0.0&type=5 "Define how many values appear for each search filter and how many search results to show on a page. You can choose to skip additional entitlement checks, automatically select and display relevant facets, and group search results under parent products.")