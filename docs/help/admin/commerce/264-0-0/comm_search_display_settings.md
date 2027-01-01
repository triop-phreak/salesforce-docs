---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9209fc549d398cd01163e6993a0aabee0f8eb5c0f6f929f4c2d9ee4a50d4dbe4
title: Configure How to Display Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_display_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_display_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee343803489fce5a72423096fca90c69b8aed9a20bc490e53e3beda8d06a7b8f
description: Define how many values appear for each search filter and how many search results to show on a page. You can choose to skip additional entitlement checks, automatically select and display relevant facets, and group search results under parent products.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure How to Display Search Results

Define how many values appear for each search filter and how many search results to show on a page. You can choose to skip additional entitlement checks, automatically select and display relevant facets, and group search results under parent products.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- **[Set the Maximum Number of Results per Page](https://help.salesforce.com/s/articleView?id=commerce.comm_search_results_per_page.htm&release=264.0.0&type=5)**  
    You can limit the number of products that appear per page on Search Results and Category Detail pages of B2B Commerce stores.
- **[Reduce Entitlement Checks for Faster Search Results in B2B Commerce Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_search_skip_entitlement_check.htm&release=264.0.0&type=5)**  
    User entitlement checks are run as part of a search index update and also when retrieving search results. Though applying both entitlement checks ensures the most accurate information is provided in Search query results, you can get faster search performance by skipping the second entitlement check.
- **[Select a Price Book for Sorting](https://help.salesforce.com/s/articleView?id=commerce.comm_search_sort_by_price_book.htm&release=264.0.0&type=5)**  
    To arrange search results in your B2B store by price, select a price book for sorting. The price book you select is always used for sorting, regardless of whether a customer is assigned to a different price book based on buyer group or entitlement policy. Deleted, archived, or inactive products are excluded from search results, which are sorted based on the store’s default currency. If the store's default currency is set to one type, such as EUR, and you sort the products by another currency, such as USD, products without prices in the sorting currency but with prices in the default currency are still considered to have prices and are displayed in the middle of the sorted list, while products without prices in the default ‌appear at the end of the sorted list‌.
- **[Automatically Select the Most Relevant Facets](https://help.salesforce.com/s/articleView?id=commerce.comm_search_autoselect_facets.htm&release=264.0.0&type=5)**  
    Automatically select, order, and display the most relevant facets based on search results of your B2B store. For example, a customer searching for "Shoes" sees categories like "Boots," "High Heels," and "Sandals" based on the number of results of each category.
- **[Set the Maximum Number of Values per Facet](https://help.salesforce.com/s/articleView?id=commerce.comm_search_max_values_per_filter.htm&release=264.0.0&type=5)**  
    On Category Detail and Search Results pages of B2B Commerce stores, facets can have values that buyers use to further narrow the products that are returned. For example, a facet like “shoes” can have values like “women,” “men,” and “children.” You can specify the number of values that a facet can have.