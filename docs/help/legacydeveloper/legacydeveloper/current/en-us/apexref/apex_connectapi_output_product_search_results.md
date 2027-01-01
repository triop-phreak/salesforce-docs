---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9443e1e78ec9df75ee70a0af41d202cf6045bfa79374db33a083b17927245ec6
title: ConnectApi.ProductSearchResults
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_search_results.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_search_results.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 806c40b511850ee8621e35a954c3d94905c95dc6bbd251b689c3f07b69d42ece
description: Product search results.
---
# ConnectApi.ProductSearchResults

Product search results.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| categories | [ConnectApi.​SearchCategory](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_category.htm "Search category.") | Categories from the search results. | 52.0 |
| correlationId | String | Reserved for future use. | 55.0 |
| facets | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​SearchFacet](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_facet.htm "Search facet.")\> | Facets from the search results. | 52.0 |
| locale | String | Locale of the search results. | 52.0 |
| productsPage | [ConnectApi.​ProductSummaryPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_summary_collection.htm "Page of product summaries.") | Page of products from the search results. | 52.0 |