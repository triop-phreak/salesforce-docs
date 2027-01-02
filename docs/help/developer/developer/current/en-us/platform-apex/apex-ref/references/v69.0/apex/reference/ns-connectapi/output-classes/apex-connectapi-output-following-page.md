---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8127d005a308ac2cc3d16e67a50434551e189c41e151495930eb06fbd59a0286
title: ConnectApi.FollowingPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-following-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-following-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d8f05c29d8be3c4bc7f844323a1e4cdcc414810d34d1f9625010ac315748d1a
products:
  - Salesforce Platform
---

# ConnectApi.FollowingPage

Page of following subscriptions.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|28.0|
|`following`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.Subscription`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-subscription.md#connectapisubscription)>|List of subscriptions.|28.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|28.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|28.0|
|`total`|Integer|Total number of records being followed across all pages.|28.0|

