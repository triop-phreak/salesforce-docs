---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 793579ebbdf8302a76dbb94cbe6a0867e2abe12b18f2a430a5eee55247c50af7
title: Customize Push Notification Functionality for iOS Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_customize.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_customize.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d49632ab3f44f628b026c10fed5aa7437a6b2e784ebd6e85de363054f6533a2b
products:
  - Marketing Cloud Engagement
---
# Customize Push Notification Functionality for iOS Apps

The Salesforce Engagement SDK offers several customization options that extend push notification support for iOS. Customize sounds, add interactive buttons, include rich media, handle URLs, and send custom data to create a tailored experience for your app users.

## Custom Sounds

[Play a custom sound](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_sounds_customize.md) when a push notification arrives. Include a sound file in your app bundle and enable the custom sound option on the MobilePush Administration page.

## Interactive Notifications

[Add buttons to push notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_interactive_notifications.md) to enable user interactions directly from the notification. Create notification categories with actions, and Engagement sends the category name in the message payload. Your app responds when a user interacts with a button.

## Rich Notifications

[Include images and videos in your notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_rich_notifications.md) to create more engaging messages. Rich notifications support titles, subtitles, and mutable content that can include personalization. A Notification Service Extension handles media downloads and attachment creation.

## Custom Keys

[Send extra data with push notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_custom_keys_handle.md) by using custom keys. Use custom keys to add tracking, pass additional information, or trigger specific app functionality. Your push notification handler extracts the values from the notification’s `userInfo` dictionary.

## URL Handling

The SDK doesn’t automatically present URLs from CloudPages or OpenDirect push notifications. [Implement URL handling](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_urls_handle.md) to control how your app responds to URLs in push notifications and inbox messages. For OpenDirect-specific guidance, see [Messages with an OpenDirect URL](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_opendirect_urls_handle.md).

## Analytics

Track successful delivery of your messages by using [push delivery analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_push_analytics_enable.md). Versions 9.0.0 and later of the SDK track when push notifications reach the SDK.
