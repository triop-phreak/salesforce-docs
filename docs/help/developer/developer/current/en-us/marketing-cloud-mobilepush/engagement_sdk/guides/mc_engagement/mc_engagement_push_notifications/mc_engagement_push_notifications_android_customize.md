---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fff720fe2ec1436249cb31d53d8d3e18f360d03b4d81e8aff7b58e1d0f578090
title: Customize Push Notification Functionality for Android Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_android_customize.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff8c4913f551ab37b4c6c8deedb326e0b01a3c974904ade2b3a3cb8c61d21804
products:
  - Marketing Cloud Engagement
---
# Customize Push Notification Functionality for Android Apps

The Salesforce Engagement SDK offers several customization options that extend push notification support for Android. Customize notification channels, launch intents, tap actions, and display properties to create a tailored experience for your app users.

## Customization Options

Start with [Customize Push Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize_basic.md) to learn how to customize notifications, launch intents, and tap actions.

For complete control over your notifications, see [Advanced Push Notification Customization](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize_full_control.md). This approach lets you manage all aspects of notification display properties and tap actions, including notification channel creation and launch intent actions.

## Notification Channels

Versions 8.0 and later of the Android operating system require you to specify a notification channel. The SDK creates a default channel called `marketing`, but you can also [create custom notification channels](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_custom_notification.md).

## Interactive Notifications

[Configure the actions](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_button_carousel.md) that occur when a user taps a button or a carousel image in a push notification.

## Notification Segmentation

Deliver location messages to specific audience segments by [implementing logic that determines whether to display a notification](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_subsegments_send.md). By using segmentation, your app can assess factors like user preferences, login status, custom profile data, or regional information before showing a message.

## Analytics and Advanced Features

Track successful delivery of your messages by using [push delivery analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_push_analytics_enable.md).
