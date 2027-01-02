---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef39dc9b46777265b7df7337c28c0dd5ac75da97a9a44b45e8c04c0fe91a50a0
title: Considerations for Multiple Notifications in the Same Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/using-streaming-api-multiple-notifications.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-multiple-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dd02d640a8d37ed3fcb26a63883706e2cf3c382ae100545680d5951d19c5745
products:
  - Salesforce Platform
---

# Considerations for Multiple Notifications in the Same Transaction

Learn about the behavior of Streaming API when multiple notifications are delivered within the same transaction.

-   **[Streaming API Notifications Sent in Reverse Order Within a Transaction](https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-multiple-notifications-reverse-order.md)**  


    In general, event notifications are delivered in the order of record changes. One exception is that when a record triggers multiple notifications within the same transaction, the last notifications are delivered first.

-   **[Multiple Streaming API Notifications for the Same Record](https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-multiple-notifications-same-record.md)**  


    In API version 37.0 and later, if a field change triggers other field changes on the same record, more notifications are sent for those fields even if they aren't tracked. Also, if a field changes multiple times in a record during a transaction, multiple notifications are sometimes sent. The notifications are sent regardless of whether the field values match the PushTopic query.

-   **[Only Last PushTopic Notification Sent for the Same Record](https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-multiple-notifications-last-notification.md)**  


    In API version 36.0 and earlier, when multiple PushTopic notifications are generated for the same record within about one millisecond and in the same transaction, only the last notification is sent.


