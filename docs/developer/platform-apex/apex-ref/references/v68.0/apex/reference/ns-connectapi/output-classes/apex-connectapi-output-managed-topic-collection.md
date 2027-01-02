---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b19d12afc8312a7d5bb3423eb462af6912a9318d6ab72837690f57c84d575cc4
title: ConnectApi.ManagedTopicCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-topic-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-topic-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60644c51ffaa06619016a2eda7c582e98d2022aff5125c0987389b4341d76079
products:
  - Salesforce Platform
---

# ConnectApi.ManagedTopicCollection

A collection of managed topics.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|32.0|
|`managedTopics`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.ManagedTopic`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-topic.md#connectapimanagedtopic)>|List of managed topics.|32.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|44.0|

