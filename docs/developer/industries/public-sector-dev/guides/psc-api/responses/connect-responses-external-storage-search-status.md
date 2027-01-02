---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92cec9526c9b9c9b95b3166fff34c72f24d7873c428d520dc45a8f81a219297b
title: External Storage Search Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-external-storage-search-status.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-external-storage-search-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9e76f3d5eb3aacb77c6b528a8d7314f02d38416e963d83ab6df118e0a7d112e
products:
  - Public Sector
---

# External Storage Search Status

Indicates whether external storage search is configured and available for the current org.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isAvailable`|Boolean|Indicates whether external storage search is configured and ready to use in the current org. When `true`, the search resource can be called.|Big, 68.0|68.0|
|`message`|String|Human-readable message describing the current availability state. Use this message to inform users why the feature is unavailable.|Big, 68.0|68.0|

