---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa1df6168ba015a175088896c338be188aef8734eb17e7bd7ba0444736f29620
title: ConnectApi.FollowerPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-follower-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-follower-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89d3f51aad0fcc2a2539a4fdd2940548394c659a58a2ad446b8ef71659ee5fe3
products:
  - Salesforce Platform
---

# ConnectApi.FollowerPage

Page of followers.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|28.0|
|`followers`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.Subscription`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-subscription.md#connectapisubscription)>|List of subscriptions.|28.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|28.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|28.0|
|`total`|Integer|Total number of followers across all pages.|28.0|

