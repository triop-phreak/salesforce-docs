---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d940ca6d2d9e08d07b76e086aeadedc5c7b033828653ce5aba290a219b9edea7
title: Only Last PushTopic Notification Sent for the Same Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/using-streaming-api-multiple-notifications-last-notification.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-multiple-notifications-last-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51b283ee5ae1708ed1e5d35592ce18c22ab0aced4086c0872ae9c0d982bbef12
products:
  - Salesforce Platform
---

# Only Last PushTopic Notification Sent for the Same Record

In API version 36.0 and earlier, when multiple PushTopic notifications are generated for the same record within about one millisecond and in the same transaction, only the last notification is sent.

The other notifications are suppressed because notifications are tracked at the millisecond level. When multiple notifications happen within a transaction at the same time—less than one millisecond—only the last notification can be delivered.

For example, let’s say you have a PushTopic for insertions and updates of contact records, and the PushTopic query selects `fieldA`. If a contact is inserted and then an Apex trigger or workflow updates `fieldA` within a short time, only the notification for the update is sent. A notification isn’t sent for the contact creation.

However, if the elapsed time between the notifications is over one millisecond, all notifications are sent for the same record, and no notification is suppressed.

To learn more about transactions, see [Apex Transactions](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_transaction.htm) in the Apex Developer Guide and [Flows in Transactions](https://help.salesforce.com/articleView?id=flow_concepts_transaction.htm) in the Salesforce Help.

**note:** In API version 37.0 and later, notifications are tracked by a unique ID and don’t depend on the time when they were generated. All notifications for the same record within one transaction are sent, and notifications aren’t suppressed.

