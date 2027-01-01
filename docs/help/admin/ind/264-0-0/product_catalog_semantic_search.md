---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 729b916014a0218db409d6d4ea372a12ede9d4c44df93966a19a6a33cbb6c511
title: Semantic Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_semantic_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_semantic_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5906ba1cb50998e3a2af7cf4d679473f9994fbf5519f37a7dd1ca0b21063ba71
description: Semantic search reduces “no results found” pages, lowers bounce rates, and improves conversions by interpreting search intent. It matches product names, descriptions, categories, and dynamic attributes based on the words that buyers enter in the search bar.
products:
  - Revenue Cloud
release: "264"
---
# Semantic Search

Semantic search reduces “no results found” pages, lowers bounce rates, and improves conversions by interpreting search intent. It matches product names, descriptions, categories, and dynamic attributes based on the words that buyers enter in the search bar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

By default, Product Discovery uses keyword-based search, which only matches exact terms. If users don’t know the exact product name or type it differently, they can miss relevant results.

Semantic search improves product discovery by:

- Interpreting synonyms (for example, “power” also finds products described with “energy”).
- Handling variations and typos (for example, “wotches” matches “watches”).
- Searching across product names, descriptions, and attributes.
- Reducing “no results found” pages and increasing relevant results.

Semantic search supports up to 15 searchable fields. Three fields are fixed — product name, product description, and category name. The remaining 12 can be configured from the searchable fields in Index and Search Configuration, including dynamic attributes.

Semantic search helps users find what they’re looking for even when they don’t know the exact product name or spelling. This reduces abandoned searches, surfaces relevant alternatives, and makes the shopping experience more intuitive.

- **[Enable Semantic Search for Product Discovery](https://help.salesforce.com/s/articleView?id=ind.product_catalog_enable_semantic_search_for_product_discovery.htm&release=264.0.0&type=5)**  
    Enable Einstein semantic search in Product Discovery to interpret search intent and surface relevant results based on synonyms, variations, and attributes.
- **[Explore Examples of Semantic Search](https://help.salesforce.com/s/articleView?id=ind.product_catalog_explore_examples_of_semantic_search.htm&release=264.0.0&type=5)**  
    See how Einstein semantic search improves results across different types of queries, including synonyms, abbreviations, misspellings, and product features.