---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 369751efb7e13e0c8a3d58fadcbd84fca706edfefdb1bc1cd813d582aaf9caa7
title: Working with PushTopics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/pushtopics/working-with-pushtopics.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/working-with-pushtopics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0107c59fe42e1ed768afa295a8bd7c72546130cb8b6392d176ea2093b8750d4b
products:
  - Salesforce Platform
---

# Working with PushTopics

Each PushTopic record that you create corresponds to a channel in CometD. The channel name is the name of the PushTopic prefixed with “/topic/”, for example, `/topic/MyPushTopic`. A Bayeux client can receive streamed events on this channel. The channel name is case-sensitive when you subscribe.

As soon as a PushTopic record is created, the system starts evaluating record creates, updates, deletes, and undeletes for matches. Whenever there’s a match, a new notification is generated. The server polls for new notifications for currently subscribed channels every second. This frequency can fluctuate depending on the overall server load.

**note:** -   Record changes that Bulk API performs don’t generate notifications because a large volume of changes can flood a channel. Also, changes made by tools that use Bulk API, such as the Mass Transfer tool or Data Loader, don’t generate notifications.
-   Cascade-deleted records don't trigger PushTopic notifications. To receive notifications for cascade-deleted records, use Change Data Capture instead. For more information, see [Change Data Capture Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm).

The PushTopic defines when notifications are generated in the channel. Specify the conditions in these PushTopic fields:

-   [PushTopic Queries](https://developer.salesforce.com/docs/platform/api-streaming/guide/pushtopic-queries.md)
-   [Events](https://developer.salesforce.com/docs/platform/api-streaming/events-and-notifications/events.md)
-   [Notifications](https://developer.salesforce.com/docs/platform/api-streaming/events-and-notifications/notifications.md)

To receive notifications, users must have read access on the object in the PushTopic query and the PushTopic itself.

**note:** PushTopic isn’t available for users in Experience Cloud sites, including Partner Community and Customer Community users. Also, PushTopic isn’t available in legacy Customer Portals.

