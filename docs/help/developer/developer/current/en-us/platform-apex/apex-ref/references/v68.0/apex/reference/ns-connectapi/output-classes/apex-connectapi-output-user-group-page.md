---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f69ed2d2e11d37e97beac3d8feaa45d8c16be1ba6a610e2c4134614173770b97
title: ConnectApi.UserGroupPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-group-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-group-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bcd666159e22eb60d67afb9704fd2feee3babc85afc372e949bf066f397868d
products:
  - Salesforce Platform
---

# ConnectApi.UserGroupPage

A paginated list of groups the context user is a member of.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|28.0|
|`groups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ChatterGroupSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupsummary.md#connectapichattergroupsummary)>|List of groups.|28.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|28.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|28.0|
|`total`|Integer|Total number of groups across all pages.|28.0|

