---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f36502e54fbad047115e9d50475b4c338f84477afcc88400910ed0cf466350bf
title: ConnectApi.GroupRecordPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-grouprecordpage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-grouprecordpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 165ecc69c832e20196a6829ed471fc93f9aac663fa085e6beed2a68d6e23c518
products:
  - Salesforce Platform
---

# ConnectApi.GroupRecordPage

A paginated list of `ConnectApi.GroupRecord` objects.

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`current​PageUrl`|String|Connect REST API URL identifying the current page.|33.0|
|`next​PageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|33.0|
|`previous​PageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|33.0|
|`records`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.GroupRecord`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-grouprecord.md#connectapigrouprecord)>|List of records on the current page.|33.0|
|`total​Record​Count`|Integer|Total number of records associated with the group.|33.0|

