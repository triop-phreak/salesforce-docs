---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99c0759848a871eb107bc92be1c3631f605704a0df6611873dd74ee884006235
title: Streaming API Notifications Sent in Reverse Order Within a Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/using-streaming-api-multiple-notifications-reverse-order.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-multiple-notifications-reverse-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46624db804d36fd739980ed615e40f9dd102b412d22512820375bf57ec9e19e7
products:
  - Salesforce Platform
---

# Streaming API Notifications Sent in Reverse Order Within a Transaction

In general, event notifications are delivered in the order of record changes. One exception is that when a record triggers multiple notifications within the same transaction, the last notifications are delivered first.

For example, let’s say you have a PushTopic for insertions and updates of contact records, and the PushTopic query selects `fieldA`. If a contact is inserted and then an Apex trigger or workflow updates `fieldA` in the same transaction, the order of notifications sent is:

-   Notification for the update of `fieldA`
-   Notification for the insertion of the record

In this case, the order of notifications depends on the order in which the Lightning Platform commits transactions.

