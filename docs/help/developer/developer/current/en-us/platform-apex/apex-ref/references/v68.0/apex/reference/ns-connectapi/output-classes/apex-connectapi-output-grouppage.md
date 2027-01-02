---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0efa6dd6f2ada0244e771660e8d7f048ba671e3dea71858786c479457513f68a
title: ConnectApi.ChatterGroupPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-grouppage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-grouppage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86e1cfaeac8eb8fa1dde4fa8d10b2a653892e87e0237adf06fab14a2de867170
products:
  - Salesforce Platform
---

# ConnectApi.ChatterGroupPage

Page of groups.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|28.0|
|`groups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ChatterGroupDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupdetail.md#connectapichattergroupdetail)>|List of group details.|28.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|28.0|
|`previous​PageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|28.0|

