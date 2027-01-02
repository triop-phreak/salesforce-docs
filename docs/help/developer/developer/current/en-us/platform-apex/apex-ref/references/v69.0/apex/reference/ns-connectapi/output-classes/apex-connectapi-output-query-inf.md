---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf9be5c2b3e79bd9d7a00f8699bee1a227f419f88b78aacb54fc3e70560022d0
title: ConnectApi.QueryInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-query-inf.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-query-inf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a09550a35c3314d3a19d5a0d63386fc10308230c5e254d50967ad260d2021cfc
products:
  - Salesforce Platform
---

# ConnectApi.QueryInfo

Query execution information.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`queryId`|String|Unique identifier assigned to a search query to enable tracking usage and analysis of user interactions with search results.|65.0|
|`sobjects`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​ObjectQueryInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-object-query-inf.md)>|Query execution information for the object.|64.0|
|`status`|[`ConnectApi.​SearchStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-statu.md)|Status on the object search such as error messages and warnings.|64.0|

