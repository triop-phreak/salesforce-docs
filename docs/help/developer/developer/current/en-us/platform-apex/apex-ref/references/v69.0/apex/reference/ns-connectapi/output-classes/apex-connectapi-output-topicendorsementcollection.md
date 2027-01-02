---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ced5c90eda32c36196181e142e939539cdabf24413ac2197ea42708045bd71a
title: ConnectApi.TopicEndorsementCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-topicendorsementcollection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topicendorsementcollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 809fc535ece6ca9f9d0972aabefdc84ff8d4d778c798cf6f1c1264da4dd95ac8
products:
  - Salesforce Platform
---

# ConnectApi.TopicEndorsementCollection

Collection of topic endorsement response bodies.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|30.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|30.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|30.0|
|`topicEndorsements`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topic.md#connectapitopic)>|List of topic endorsements.|30.0|

