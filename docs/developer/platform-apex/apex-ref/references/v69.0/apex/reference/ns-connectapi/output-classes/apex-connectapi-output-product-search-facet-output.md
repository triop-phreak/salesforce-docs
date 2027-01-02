---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b57054451eab5dff58bf19de11c8b7ad811703d08368f53aa9f7dbfeb67e2def
title: ConnectApi.ProductSearchFacetOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-search-facet-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-search-facet-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b59df67a8a2bd4fd0c2e3764fac92752cd2346679e4b4d857f8b7197b29485ca
products:
  - Salesforce Platform
---

# ConnectApi.ProductSearchFacetOutputRepresentation

Product search facet value.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributeType`|String|Attribute type of the facet value.|59.0|
|`displayName`|String|Display name of the facet value.|59.0|
|`displayRank`|Integer|Display rank of the facet value.|59.0|
|`displayType`|String|Display type of the facet value.|59.0|
|`facetType`|String|Type of the facet.|59.0|
|`nameOrId`|String|Name or ID of the facet.|59.0|
|`values`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`ConnectApi.ProductSearchFacetValueOutputRepresentation`>|A list of facet values for the search.|59.0|

