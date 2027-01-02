---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f0b40b4e7eb257fbf3519fe31ce3f82f18ca24f2b9506fa822d45cf406e8850
title: ConnectApi.UserPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8593aaf818a246497132822359f7c95f73bc6132a4df8ad24a55139fd19e4aec
products:
  - Salesforce Platform
---

# ConnectApi.UserPage

Page of users.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageToken`|Integer|Token identifying the current page.|28.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|28.0|
|`nextPageToken`|Integer|Token identifying the next page, or `null` if there isn’t a next page.|28.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|28.0|
|`previousPageToken`|Integer|Token identifying the previous page, or `null` if there isn’t a previous page.|28.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|28.0|
|`users`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.UserDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-detail.md#connectapiuserdetail)>|List of user detail information. If the context user doesn’t have permission to see a property, the property is set to `null`.|28.0|

