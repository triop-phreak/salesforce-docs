---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c2a47e81bce05d66d96a3d3ee21115d7a2a39e447f4d6a04b0db63a3f04ab42b
title: ConnectApi.CommerceProductSearchResults
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_commerce_product_search_results.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_product_search_results.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9c2e1e43bc2885079d1300760b29867993fdf880d2e1636de9b76eb68b33524
description: Product search results information.
---
# ConnectApi.CommerceProductSearchResults

Product search results information.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| categories | [ConnectApi.​SearchCategory](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_category.htm "Search category.") | Categories from the search results. | 52.0 |
| correlationId | String | Reserved for future use. | 55.0 |
| facets | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​SearchFacet](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_search_facet.htm "Search facet.")\> | Facets from the search results. | 52.0 |
| locale | String | Locale of the search results. | 52.0 |
| productsPage | [ConnectApi.​ProductSummaryPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_product_summary_collection.htm "Collection of product summary representations in product search results.") | Page of products from the search results. | 52.0 |