---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1914e6ee9f075c21a69038ef06d5a5c29a8bbcb9b222bf2fd19b88b1af80b121
title: ConnectApi.AnnouncementPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-announcementpage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-announcementpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0806e0ad058263f4fb556ba5629d90d8ec21171b9a503e94ffa226fe06c95b1c
products:
  - Salesforce Platform
---

# ConnectApi.AnnouncementPage

A collection of announcements.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`announcements`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.Announcement`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-announcement.md#connectapiannouncement)>|A collection of `ConnectApi.Announcement` objects.|31.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|31.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|31.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|31.0|

