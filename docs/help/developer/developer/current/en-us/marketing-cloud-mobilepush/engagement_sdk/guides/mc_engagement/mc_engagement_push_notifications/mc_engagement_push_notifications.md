---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a811ec3f9c04dc5b985b32f748f9a34e0b58862f1c319c77ea2c56999eff9c15
title: Push Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 410bb72ebf0bc3b5abd501ac5d0f02143f0dea6ee2d811367a64f0dcd582af44
products:
  - Marketing Cloud Engagement
---
# Push Notifications

Use the Salesforce Engagement SDK to send push notifications to your mobile app users. Send push notifications to reach your users with timely, personalized messages, even when they aren’t actively using your app.

## Configure Push Notifications

Start by setting up push notification capabilities in your app. For iOS apps, see [Push Notifications for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios.md) and [Enable Push Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_enable.md). For Android apps, see [Push Notifications for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android.md). Before sending notifications to Android 13+ devices, [Request Push Notification Permission](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_permission_request.md) from users.

## Customize Notification Appearance

Customize the look and behavior of your push notifications to match your brand. For iOS apps, see [Customize Push Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_customize.md) and [Customize Sounds](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_sounds_customize.md) to customize notification sounds.

For Android apps, start with [Customize Push Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize.md). Then explore [Basic Customization](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize_basic.md) for icons, colors, and sounds. For complete control over presentation, see [Full Control Customization](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize_full_control.md). You can also create [Custom Notification Builder](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_custom_notification.md) layouts.

## Add Rich Media and Interactions

Enhance your notifications with media and interactive elements. iOS apps can show [Rich Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_rich_notifications.md) with images and videos. iOS apps can also implement [Interactive Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_interactive_notifications.md) with action buttons.

Android apps can implement [Button Carousel Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_button_carousel.md) with multiple actions.

## Handle Notification Actions on iOS

Respond to user interactions with notifications in your iOS app. You can [Handle URLs](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_urls_handle.md), [Handle OpenDirect URLs](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_opendirect_urls_handle.md) for deep linking, and [Handle Custom Keys](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_custom_keys_handle.md) for custom payload data.

## Target and Track Notifications

Send notifications to specific user groups and measure their effectiveness. Android apps can [Send Push Notifications to Subsegments](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_subsegments_send.md) to target particular audiences.

Track notification performance by enabling push analytics. For iOS apps, see [Enable Push Analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_push_analytics_enable.md). For Android apps, see [Enable Push Analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_push_analytics_enable.md).
