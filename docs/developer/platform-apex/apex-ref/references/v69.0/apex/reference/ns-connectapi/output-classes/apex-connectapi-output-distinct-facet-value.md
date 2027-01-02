---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: feb46ee29992c7cb67ca31689c96552d9c0dc6c579d7149f1d1aaabfc8db808f
title: ConnectApi.DistinctFacetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-distinct-facet-value.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-distinct-facet-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ee83f701a90e34bc8b2a27aff365ba534350b8000a836d66eaba0602761a262
products:
  - Salesforce Platform
---

# ConnectApi.DistinctFacetValue

Distinct facet value.

This class is a subclass of [ConnectApi.FacetValue](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-facet-value.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`displayMetadata`|[`ConnectApi.DistinctFacetValue​DisplayMetadata​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-distinct-facet-value-display-metadata.md)|Map of metadata required for rendering the facet value.|64.0|
|`displayName`|String|Display name of the facet value.|52.0|
|`nameOrId`|String|Developer name of the attribute.|52.0|
|`productCount`|Long|Number of products in the search result that match the facet value.|52.0|

**See Also**  


-   [ConnectApi.DistinctValueSearchFacet](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-distinct-value-search-facet.md)

