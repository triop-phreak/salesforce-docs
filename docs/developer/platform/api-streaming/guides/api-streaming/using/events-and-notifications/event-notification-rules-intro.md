---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1ef13ec216ceaa33766dc98f134401976ba9f6134be4ea90d6fc07072dbd2d4
title: Event Notification Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/events-and-notifications/event-notification-rules-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/event-notification-rules-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bceb1343525b3ff55cdfbbe426f1a5c20903a66e3460343615088d06aee6c5e
products:
  - Salesforce Platform
---

# Event Notification Rules

Notifications are generated for record events based on how you configure your PushTopic. The Streaming API matching logic uses the `NotifyForOperationCreate`, `NotifyForOperationUpdate`, `NotifyForOperationDelete`, `NotifyForOperationUndelete`, and `NotifyForFields` fields in a PushTopic record to determine whether to generate a notification.

Clients must connect using the cometd/29.0 (or later) Streaming API endpoint to receive delete and undelete event notifications.

