---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8633e6ecc0e87708c2a41332e21eb76c39bbfacab69d8727333ca0d34dbd932c
title: Multiple Streaming API Notifications for the Same Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/using-streaming-api-multiple-notifications-same-record.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-multiple-notifications-same-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15607a093effdc7b31bda35d32f5bdaec37d5cbbe170476ec9fe451ad80c589f
products:
  - Salesforce Platform
---

# Multiple Streaming API Notifications for the Same Record

In API version 37.0 and later, if a field change triggers other field changes on the same record, more notifications are sent for those fields even if they aren't tracked. Also, if a field changes multiple times in a record during a transaction, multiple notifications are sometimes sent. The notifications are sent regardless of whether the field values match the PushTopic query.

Multiple notifications are sent because the first change causes the record to be reevaluated for more changes.

For example, let’s say you have a PushTopic that tracks fields specified in the WHERE clause. This snippet inserts the PushTopic with a query on the Case object.

```apex
PushTopic pushTopic = new PushTopic();
pushTopic.Name = 'MyPushTopicExample';
pushTopic.Query = 
  'SELECT Id, Status, CaseNumber, OwnerId, Priority FROM Case WHERE Priority = \'High\'';
pushTopic.ApiVersion = 37.0;
pushTopic.NotifyForFields = 'Where';
insert pushTopic;
```

Suppose that the Case object has a custom field called `MyField__c`, which the PushTopic query doesn’t track in the WHERE clause. A notification is generated for a record when the tracked `Priority` field value changes to `High`. When a trigger or workflow later updates another field, such as `MyField__c`, a notification is generated even though this field isn’t tracked. The extra notification is sent because the record met the PushTopic criteria the first time. And because it’s still the same transaction, the record remains the source of the notifications.

Another scenario is when a field’s value changes in the same transaction. For example, a case record is created with `Priority` set to `Medium`, which doesn't match the PushTopic query. Next, a trigger or workflow changes the `Priority` to `High` in the same transaction, which matches the PushTopic query. As a result, two notifications are sent, one for each change, even though the first change doesn't match the criteria. Also, the `Priority` value in both notifications contains the latest value: `High`.

**note:** In API version 36.0 and earlier, only a single notification is sent for the last record change, and there are no additional notifications. For more information, see [Only Last PushTopic Notification Sent for the Same Record](https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-multiple-notifications-last-notification.md).

