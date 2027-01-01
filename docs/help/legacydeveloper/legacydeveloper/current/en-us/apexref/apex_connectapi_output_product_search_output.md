---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4983fb1bf13608ea6990dfe547516d49b50756414fc9f089792828b59d0de202
title: ConnectApi.ProductSearchOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_search_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_search_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3d5a0b8f62887c77bb62757b74b2a93a2f986fa2b24b54703223c2352d2f106
description: Output representation of the product search response
---
# ConnectApi.ProductSearchOutputRepresentation

Output representation of the product search response

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the product. | 59.0 |
| facets | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ProductSearchFacetOutputRepresentation\>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_search_facet_output.htm "Product search facet value.") | A list of facet names to filter the search.For example, \["size\_medium", "color\_red"\]. | 59.0 |
| locale | String | Locale used for the product search. | 59.0 |
| pageNumber | Integer | Maximum number of search results pages to return. If you don't specify a value, the default is 1. | 59.0 |
| pageSize | Integer | Number of items per page. Valid values are from 1 through 100. If you don’t specify a value, the default size is 20. | 59.0 |
| products | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ProductSearchProductOutputRepresentation\>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_search_product_output.htm "Product found by a product search.") | List of products found by the search. | 59.0 |
| totalRecordsFound | Integer | Total products found. | 59.0 |