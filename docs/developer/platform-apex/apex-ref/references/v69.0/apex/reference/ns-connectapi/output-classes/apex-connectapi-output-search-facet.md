---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57455c29d6d7fba00c532174b46d3d66c540fb8c1a9a8055174da515418ddc2e
title: ConnectApi.SearchFacet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-search-facet.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-facet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ccd3b35abf3b7027fe8de2278a707f1bdcea8f02366c9054ca9dbd6e9420575
products:
  - Salesforce Platform
---

# ConnectApi.SearchFacet

Search facet.

This class is abstract and is a superclass of [ConnectApi.DistinctValueSearchFacet](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-distinct-value-search-facet.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributeType`|[`ConnectApi.​CommerceSearch​AttributeType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchattributetype)|Search attribute type. Values are:<ul><li>`Custom`</li><li>`PricebookEntry`</li><li>`ProductAttribute`</li><li>`ProductCategory`</li><li>`Product2`</li><li>`Standard`</li></ul>|52.0|
|`displayName`|String|Display name of the facet.|52.0|
|`displayRank`|Integer|Display rank of the facet. Valid values are from 1 through 50.|52.0|
|`displayType`|[`ConnectApi.​CommerceSearchFacet​DisplayType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchfacetdisplaytype)|Display type of the facet. Values are:<ul><li>`CategoryTree`</li><li>`DatePicker`</li><li>`MultiSelect`</li><li>`SingleSelect`</li></ul>|52.0|
|`facetType`|[`ConnectApi.​CommerceSearch​FacetType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchfacettype)|Search facet type. Value is:<ul><li>`DistinctValue`</li><li>`Range`</li></ul>|52.0|
|`nameOrId`|String|Developer name of the attribute. In version 52.0 and later, the ID of the attribute isn’t supported.|52.0|

**See Also**  


-   [ConnectApi.ProductSearchResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-search-results.md)

