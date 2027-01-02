---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c26bec377198b4f5dc5ba9e810b6053dfca50beec9d5a1b93b6c53d37fbb8ef
title: ConnectApi.DistinctValueSearchFacet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-distinct-value-search-facet.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-distinct-value-search-facet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01a62a67f595a9fff1535db35265c9b90292f4fb0d496497b46e98810fdbf20d
products:
  - Salesforce Platform
---

# ConnectApi.DistinctValueSearchFacet

Facet with distinct values in product search results.

This class is a subclass of [ConnectApi.SearchFacet](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-search-facet.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`values`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​DistinctFacetValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-distinct-facet-value.md)>|Values of the facet found in the search result. Sorted by display name in alphabetical order.|52.0|

