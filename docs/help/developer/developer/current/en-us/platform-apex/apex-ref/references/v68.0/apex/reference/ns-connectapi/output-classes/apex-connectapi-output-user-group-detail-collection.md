---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 529b48eae556cff13062a3e3959a371dc91a65c24956deb423339db7469c5d08
title: ConnectApi.UserGroupDetailPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-group-detail-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-group-detail-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac1fe73fe423f96ef6322deb4bc635c562e4e264100cc16802682146df8959ac
products:
  - Salesforce Platform
---

# ConnectApi.UserGroupDetailPage

A page of groups that a user is a member of.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageUrl`|String|URL to the current page.|45.0|
|`groups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ChatterGroupDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupdetail.md)>|Collection of groups that the user is a member of.|45.0|
|`nextPageUrl`|String|URL to the next page, or `null` if there is no next page.|45.0|
|`previousPageUrl`|String|URL to the previous page, or `null` if there is no previous page.|45.0|
|`total`|Integer|Total number of groups that the user is a member of.|45.0|

