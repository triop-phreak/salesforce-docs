---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3ebcd800e088760f0ab8027876a4ccf03c683174ffc8008e22bc91b52f1702d
title: Manage Product Search Filters for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_add_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_add_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b28cf51fb15cb7b7323dc2863cbec6b062a888d20d6edf2056d6bc1ba18ddb92
description: Help customers narrow their search results by managing product search filters in B2B Commerce. Configure filters for standard product fields, such as price and product family, or variation attribute fields, such as size and color. Control how filter values appear to buyers by setting the sort order for each filter.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Manage Product Search Filters for a B2B Store

Help customers narrow their search results by managing product search filters in B2B Commerce. Configure filters for standard product fields, such as price and product family, or variation attribute fields, such as size and color. Control how filter values appear to buyers by setting the sort order for each filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

When adding product filters, keep in mind that field permissions-level security isn't applied to results filters. Add only the results filters that you want buyers to see. See [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Adding many high-cardinality filters, with more than 50 unique values, can increase search latency. To keep the search responsive, limit the number of filterable fields and values.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Search**.
3. On the Results Filters tab, click **Manage Filters**.
4. Move filters from the Available Fields column to the Selected Fields column, and then click **Next**.
    
    By default, you can configure up to 25 searchable fields and 50 filterable fields. To configure a total of 100 searchable and filterable fields, contact Salesforce Customer Support. The Category field is always included as a filter option and can't be removed.
5. To change the display order of the filters, select a filter in the Selected Fields column and use the up and down arrows to move the filter.
    
    If you choose to automatically select the 10 most-relevant facets, the order in the Selected Fields column is ignored.
6. To remove a filter, select it from the Selected Fields column and move it to the Available Fields column.
7. Click **Next** to select a sort order for each filter.
    
    The sort order determines how filter values appear to buyers in the store.
    
    - **Alphabetical**: Show filter values in alphabetical order. Use this option for attributes buyers typically browse by name, such as color or brand.
    - **Count**: Show filter values based on the number of matching products. Use this option to display values with the highest product counts first, helping buyers find products faster.
    
    For example, if Color is sorted alphabetically, buyers see Black, Blue, Green, and Red. If Size is sorted by count (most to least) and Small has the most matching products, Small appears first.
8. Save your changes.
9. On the Search Index tab, update the search index.
    
    Changes to filter configuration and sort order appear in the store after the next search index rebuild. See [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&release=264.0.0&type=5 "Update your search index so that changes to your products appear on your search and category pages. You can manually update the index or turn on automatic system updates.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important We recommend that you localize all filter values, such as red, blue, and green on a color filter and update the search index to reflect the changes on the results page. By localizing the values, you make sure that all filters appear as expected. For more information about translation and localization, see [Sell Globally](https://help.salesforce.com/s/articleView?id=commerce.comm_language_currency.htm&release=264.0.0&type=5 "Enable languages, translations, and currencies to expand the reach of your B2B Commerce store to countries around the world.").

#### See Also

- [Mark Products as Searchable or Not Searchable](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_products.htm&release=264.0.0&type=5 "After you create your initial search index, all products in the catalog are searchable by default. If you want to make a product not searchable, you can exclude it from search. You can change whether a product is searchable at any time.")
- [Mark Product Fields as Searchable or Not Searchable for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_fields.htm&release=264.0.0&type=5 "Marking fields as searchable helps the search engine index more content, improving search accuracy and relevance in you B2B Commerce store. Avoid marking fields as searchable if the fields contain sensitive information or provide generic data.")
- [Configure How to Display Search Results](https://help.salesforce.com/s/articleView?id=commerce.comm_search_display_settings.htm&release=264.0.0&type=5 "Define how many values appear for each search filter and how many search results to show on a page. You can choose to skip additional entitlement checks, automatically select and display relevant facets, and group search results under parent products.")
- [Automatically Select the Most Relevant Facets](https://help.salesforce.com/s/articleView?id=commerce.comm_search_autoselect_facets.htm&release=264.0.0&type=5 "Automatically select, order, and display the most relevant facets based on search results of your B2B store. For example, a customer searching for \"Shoes\" sees categories like \"Boots,\" \"High Heels,\" and \"Sandals\" based on the number of results of each category.")
- [Search Data Limits](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-search-limits.html)