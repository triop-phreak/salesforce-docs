---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53cc29dba65b28eaa72e241e037d24754bd2c9ddd6ab8e7e1a552ccdf7cede06
title: ConnectApi.TopicPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-topicpage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topicpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b59612e33cd5b03b292ce045221958fdfc0d9dbb1ef5ed80b0cdfbcc024ef449
products:
  - Salesforce Platform
---

# ConnectApi.TopicPage

Page of topics.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|29.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|29.0|
|`topics`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-topic.md#connectapitopic)>|List of topics.|29.0|

