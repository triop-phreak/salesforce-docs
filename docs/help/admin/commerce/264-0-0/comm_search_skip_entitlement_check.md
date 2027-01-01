---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc85d3b29fe12fbb68c8b1bd6bee3688706386572a345bf29c50e84cb7a54385
title: Reduce Entitlement Checks for Faster Search Results in B2B Commerce Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_skip_entitlement_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_skip_entitlement_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abe1ebc23177ecdf80f6a707e26a86a65586109a7c869f78c3187f9363e17815
description: User entitlement checks are run as part of a search index update and also when retrieving search results. Though applying both entitlement checks ensures the most accurate information is provided in Search query results, you can get faster search performance by skipping the second entitlement check.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Reduce Entitlement Checks for Faster Search Results in B2B Commerce Stores

User entitlement checks are run as part of a search index update and also when retrieving search results. Though applying both entitlement checks ensures the most accurate information is provided in Search query results, you can get faster search performance by skipping the second entitlement check.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Search**.
3. Click the **Additional Settings** tab.
4. In the Performance section, click the pencil next to Skip Entitlement Checks During Search, and select the checkbox.
5. Save your changes.

After disabling the second entitlement check, update the search index to ensure that the data is up to date. Changing entitlements and not updating the search index results in mismatched data and can produce inaccurate results.

#### See Also

- [Configure How to Display Search Results](https://help.salesforce.com/s/articleView?id=commerce.comm_search_display_settings.htm&release=264.0.0&type=5 "Define how many values appear for each search filter and how many search results to show on a page. You can choose to skip additional entitlement checks, automatically select and display relevant facets, and group search results under parent products.")
- [Mark Products as Searchable or Not Searchable](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_products.htm&release=264.0.0&type=5 "After you create your initial search index, all products in the catalog are searchable by default. If you want to make a product not searchable, you can exclude it from search. You can change whether a product is searchable at any time.")
- [Mark Product Fields as Searchable or Not Searchable for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_mark_fields.htm&release=264.0.0&type=5 "Marking fields as searchable helps the search engine index more content, improving search accuracy and relevance in you B2B Commerce store. Avoid marking fields as searchable if the fields contain sensitive information or provide generic data.")
- [Manage Product Search Filters for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_add_filters.htm&release=264.0.0&type=5 "Help customers narrow their search results by managing product search filters in B2B Commerce. Configure filters for standard product fields, such as price and product family, or variation attribute fields, such as size and color. Control how filter values appear to buyers by setting the sort order for each filter.")
- [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&release=264.0.0&type=5 "Update your search index so that changes to your products appear on your search and category pages. You can manually update the index or turn on automatic system updates.")