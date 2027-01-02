---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9419c2e63b75a169da0ebdcef4b4c2580c54f5d8da54a6b9461e19f76fc6132
title: Inbox Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_inbox_messages/mc_engagement_inbox_messages.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b837bce74323fc2750ee992e783178b5c1f4b1b93ee382f1009c678e548325b3
products:
  - Marketing Cloud Engagement
---
# Inbox Messages

Inbox messaging enables you to deliver persistent messages to users within your mobile app. Unlike push notifications that disappear after being dismissed, inbox messages remain available for users to view at any time, creating a dedicated space for important communications, promotions, and updates.

The Marketing Cloud SDK provides comprehensive support for three types of inbox messages:

- **Inbox 1.0** - The original inbox message format with CloudPage URLs
- **Inbox 2.0** - Enhanced inbox messages with additional fields like subtitles and messages, plus new call-to-action options including App URL, Web URL, and None
- **Copy Push Notification to Inbox** - Push notifications that also appear in the inbox, ensuring users can access the message even if they miss the initial notification

**note:** Starting with version 12.0.0 of the SDK, inbox messaging is provided by the Inbox feature module instead of the MobilePush module. To use inbox messaging in version 12, configure the Inbox feature module when you initialize the SDK, and access inbox messages through the `InboxFeature` class. To update an app that uses an earlier version of the SDK, see [Upgrade to SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_upgrade/mc_engagement_upgrade_v12.md).

## Key Features

The SDK provides convenience methods for managing inbox messages, including:

- Retrieving all messages, unread messages, read messages, and deleted messages
- Marking messages as read or deleted
- Refreshing the inbox to fetch new messages
- Sorting messages by sent date
- Accessing message properties like subject, dates, custom data, and media

For Alert + Inbox messages, you can configure the SDK to automatically mark inbox messages as read when users tap on the corresponding push notification, creating a seamless experience across notification and inbox channels.

If your app also uses the Mobile App Messaging SDK for Marketing Cloud Next, the Inbox feature module stores inbox messages from both Marketing Cloud Engagement and Marketing Cloud Next. See [Mobile Inbox](https://developer.salesforce.com/docs/marketing/mc_next/mc_next_inbox_messages/mc_next_inbox_messages.md).
