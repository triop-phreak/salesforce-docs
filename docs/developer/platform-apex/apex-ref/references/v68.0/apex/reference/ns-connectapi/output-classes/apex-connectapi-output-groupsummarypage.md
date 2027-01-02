---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e9cae6a3b6ef285748d78ce2654016b39d76ae66592f82e6772af48544b7721
title: ConnectApi.ChatterGroupSummaryPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-groupsummarypage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupsummarypage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aabd8646afd3db83a4559b245fc7b86e1e2d46b69347c14f97a59d45e597d909
products:
  - Salesforce Platform
---

# ConnectApi.ChatterGroupSummaryPage

Page of group summaries.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|29.0|
|`groups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ChatterGroupSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupsummary.md#connectapichattergroupsummary)>|List of group summary objects.|29.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|29.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|29.0|

