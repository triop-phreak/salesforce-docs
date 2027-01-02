---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 539957253bab21e1669d99e637190f0b1c0a29b31cf7d4bb9eb1482cbfc70820
title: External Storage Search Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-external-storage-search-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-external-storage-search-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75366c33223a1253e8f21cd2e018e60d3a8959f998cd2a69d89ee456490489c8
products:
  - Public Sector
---

# External Storage Search Response

Contains one page of documents that matched an external storage search, along with pagination details for retrieving additional results.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasMore`|Boolean|Indicates whether more pages of results are available beyond the current page.|Big, 68.0|68.0|
|`nextSearchHandle`|String|Opaque pagination token. Pass this value as `searchHandle` in the next request to retrieve the following page of results.|Big, 68.0|68.0|
|`results`|[External Storage Search Result](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-external-storage-search-result.md)[]|Matching documents for the current page, ordered by relevance.|Big, 68.0|68.0|
|`totalResults`|Integer|Total number of matching documents across all pages.|Big, 68.0|68.0|

