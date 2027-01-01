---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1ec83ecf5c1d5cb7414e53c6847b8a71c991a4800d38f68d0aa59d5864852b8
title: Set the Maximum Number of Values per Facet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_max_values_per_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_max_values_per_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36ab4c39c6b1c2ae7a773d7332fe12d7f831e595bf426c16c3f3ee15c7214c82
description: On Category Detail and Search Results pages of B2B Commerce stores, facets can have values that buyers use to further narrow the products that are returned. For example, a facet like “shoes” can have values like “women,” “men,” and “children.” You can specify the number of values that a facet can have.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set the Maximum Number of Values per Facet

On Category Detail and Search Results pages of B2B Commerce stores, facets can have values that buyers use to further narrow the products that are returned. For example, a facet like “shoes” can have values like “women,” “men,” and “children.” You can specify the number of values that a facet can have.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Search**.
3. Click the **Additional Settings** tab.
4. Under Filtering and Sorting, click the pencil next to Maximum Values per Filter, and enter a number from 1 to 100.
5. Save your changes.
    
    It can take up to 2 minutes for the search page to reflect the change.

#### See Also

- [Configure How to Display Search Results](https://help.salesforce.com/s/articleView?id=commerce.comm_search_display_settings.htm&release=264.0.0&type=5 "Define how many values appear for each search filter and how many search results to show on a page. You can choose to skip additional entitlement checks, automatically select and display relevant facets, and group search results under parent products.")
- [Mark Products as Searchable or Not Searchable](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_products.htm&release=264.0.0&type=5 "After you create your initial search index, all products in the catalog are searchable by default. If you want to make a product not searchable, you can exclude it from search. You can change whether a product is searchable at any time.")
- [Mark Product Fields as Searchable or Not Searchable for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_fields.htm&release=264.0.0&type=5 "Marking fields as searchable helps the search engine index more content, improving search accuracy and relevance in you B2B Commerce store. Avoid marking fields as searchable if the fields contain sensitive information or provide generic data.")
- [Manage Product Search Filters for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_add_filters.htm&release=264.0.0&type=5 "Help customers narrow their search results by managing product search filters in B2B Commerce. Configure filters for standard product fields, such as price and product family, or variation attribute fields, such as size and color. Control how filter values appear to buyers by setting the sort order for each filter.")