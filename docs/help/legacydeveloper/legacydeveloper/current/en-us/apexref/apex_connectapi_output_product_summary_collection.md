---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8efbc064da96849fc45b903b2026fdb69ee630881188d57381e31669cc91ecda
title: ConnectApi.ProductSummaryPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_summary_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_summary_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ac1872825783ca629a1bae887c1f67e37af454fbe2e133eca9bbef489522d52
description: Page of product summaries.
---
# ConnectApi.ProductSummaryPage

Page of product summaries.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the product. | 52.0 |
| pageSize | Integer | Number of products per page in the search results. | 52.0 |
| products | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ProductSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_summary.htm "Product summary.")\> | Collection of product summaries. | 52.0 |
| total | Long | Total number of products in the search results. | 52.0 |

#### See Also

- [ConnectApi.ProductSearchResults](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_search_results.htm "Product search results.")