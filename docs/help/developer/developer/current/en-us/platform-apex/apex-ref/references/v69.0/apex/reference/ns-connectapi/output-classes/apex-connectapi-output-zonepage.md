---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da96fbbaa444c80a9f077ddea770b325570e7bcff7f26f08c4f87fe5faff96fb
title: ConnectApi.ZonePage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-zonepage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-zonepage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36c75c6652fa1008811ee737d6419d580f6be397e398798910cadf9bc823a15a
products:
  - Salesforce Platform
---

# ConnectApi.ZonePage

Page of zones.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`zones`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.Zone`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-zone.md#connectapizone)>|A list of one or more zones.|29.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|29.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|29.0|

