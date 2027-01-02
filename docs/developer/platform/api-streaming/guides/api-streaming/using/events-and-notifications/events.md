---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09e15810f781221c67e95f8717d441dd2c2c102149ea70c44c07f60b84d7bd6c
title: Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/events-and-notifications/events.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cce7db02555df87eb2ba62e2549c7a61a8441cab796136a3bc58ec1fd4f5457
products:
  - Salesforce Platform
---

# Events

Events that may generate a notification are the creation, update, delete, or undelete of a record. The PushTopic `NotifyForOperationCreate`, `NotifyForOperationUpdate`, `NotifyForOperationDelete`, and `NotifyForOperationUndelete` fields enable you to specify which events may generate a notification in that PushTopic channel. The fields are set as follows:

|Field|Description|
|-----|-----------|
|`NotifyForOperationCreate`|`true` if a create operation should generate a notification, otherwise, `false`.|
|`NotifyForOperationDelete`|`true` if a delete operation should generate a notification, otherwise, `false`.|
|`NotifyForOperationUndelete`|`true` if an undelete operation should generate a notification, otherwise, `false`.|
|`NotifyForOperationUpdate`|`true` if an update operation should generate a notification, otherwise, `false`.|

In API version 28.0 and earlier, you use the `NotifyForOperations` field to specify which events generate a notification, and can only specify create or update events. The `NotifyForOperations` values are:

|`NotifyForOperations` Value|Description|
|---------------------------|-----------|
|`All` (default)|Evaluate a record to possibly generate a notification whether the record has been created or updated.|
|`Create`|Evaluate a record to possibly generate a notification only if the record has been created.|
|`Update`|Evaluate a record to possibly generate a notification only if the record has been updated.|
|`Extended`|A value of `Extended` means that neither create or update operations are set to generate events. This value is provided to allow clients written to API version 28.0 or earlier to work with Salesforce organizations configured to generate delete and undelete notifications.|

The event field values together with the `NotifyForFields` value provides flexibility when configuring when you want to generate notifications using Streaming API.

