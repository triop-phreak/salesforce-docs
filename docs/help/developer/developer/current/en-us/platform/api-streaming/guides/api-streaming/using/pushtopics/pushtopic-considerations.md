---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20f5cfce88d302ca5255fd267a558fc5996f2d4db08afbe4d38c01050f1e423a
title: PushTopic Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/pushtopics/pushtopic-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/pushtopic-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 751bdce2d6021152f25319e4c25c13d3565bdcdc053624d391d46c73bd6b41da
products:
  - Salesforce Platform
---

# PushTopic Considerations

Keep in mind these considerations when subscribing to PushTopic events.

-   **[PushTopic Event Publishing for PersonAccount](https://developer.salesforce.com/docs/platform/api-streaming/guide/pushtopic-event-publishing-for-personaccount.md)**  


    PushTopic only targets the Account record when publishing events for changes to a PersonAccount. Although a PersonAccount is internally composed of one Account record and one Contact record, changes to the Contact record are handled through the Account record with which it is associated in PushTopic event subscriptions. Therefore, PushTopic events are based solely on changes to the Account record.

-   **[PushTopic Notification Message Order](https://developer.salesforce.com/docs/platform/api-streaming/using-streaming-api-message-order.md)**  

-   **[Considerations for Multiple Notifications in the Same Transaction](https://developer.salesforce.com/docs/platform/api-streaming/using-streaming-api-multiple-notifications.md)**  


