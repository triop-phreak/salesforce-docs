---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20122c2027029a633d604fac3c562b29d156e05f4e914f49dd2aae5eb83e1315
title: Pagination Meta
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-pagination-meta.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-pagination-meta.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86bed1a8e9402e0eb567915dc0d178c2fb1c6f97f1cc82247dd8f933f0c59f13
products:
  - Manufacturing
---

# Pagination Meta

Pagination metadata for the API responses.

## JSON Example


```nolang
{
  "pageNumber": 1,
  "pageSize": 10,
  "hasNext": false
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasNext`|Boolean|Whether the next page is present for the response.|Big, 66.0|66.0|
|`pageNumber`|Integer|The page number of the response.|Big, 66.0|66.0|
|`pageSize`|Integer|The page size of the response.|Big, 66.0|66.0|

