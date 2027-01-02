---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1b2245847986d8e162eac52c40677c176b244425bef76b3ad426a8ef6bfe474
title: ConnectApi.RangeSearchFacet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-range-search-facet.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-range-search-facet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e77733c6d6f4513e682302b31f549b6327f4e23471cc79bc23f4388f745067f1
products:
  - Salesforce Platform
---

# ConnectApi.RangeSearchFacet

Range facet with minimum and maximum values in product search results.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributeType`|String|Type of search attribute for the refinement. Values are:<ul><li>`Custom`</li><li>`Standard`</li><li>`PricebookEntry`</li></ul>|64.0|
|`displayMetadata`|[`ConnectApi.RangeFacetDisplayMetadataRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-range-facet-display-metadata.md)|Metadata required for rendering the range facet.|64.0|
|`displayName`|String|Display name of the facet.|64.0|
|`displayRank`|String|Display rank of the facet. Valid values are from 1 through 50.|64.0|
|`displayType`|String|Display type of the facet. Value is:<ul><li>`Range`</li></ul>|64.0|
|`facetType`|String|Type of the facet. Value is:<ul><li>`Range`</li></ul>|64.0|
|`max`|String|Maximum value of the facet found in the search result.|64.0|
|`min`|String|Minimum value of the facet found in the search result.|64.0|
|`nameOrId`|String|Developer name of the attribute for the refinement.|64.0|

