---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04814deefba21a351fae622cb84d27484ec8b811bceb0a6de556099f97dd31ac
title: ConnectApi.ProductSearchOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-search-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-search-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e43ddc1c30c4e1ffed7fa584710d6359ab6a50f6c4e4fb7c198b3353f543d48
products:
  - Salesforce Platform
---

# ConnectApi.ProductSearchOutputRepresentation

Output representation of the product search response

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the product.|59.0|
|`facets`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ProductSearchFacetOutputRepresentation`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-search-facet-output.md)|A list of facet names to filter the search.For example, `["size_medium", "color_red"]`.|59.0|
|`locale`|String|Locale used for the product search.|59.0|
|`pageNumber`|Integer|Maximum number of search results pages to return. If you don't specify a value, the default is 1.|59.0|
|`pageSize`|Integer|Number of items per page. Valid values are from 1 through 100. If you don’t specify a value, the default size is 20.|59.0|
|`products`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ProductSearchProductOutputRepresentation`>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-search-product-output.md)|List of products found by the search.|59.0|
|`totalRecordsFound`|Integer|Total products found.|59.0|

