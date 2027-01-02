---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c6f297b47b0c02b1c1c56883b47bb05b07e0231392f68b6ebf8c530f562e347
title: Push Notifications for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f66c7325c0cf8e67db9904b19e6dc1f11c222e3311c7bd9560731e9237942ec9
products:
  - Marketing Cloud Engagement
---
# Push Notifications for Android

Use the Salesforce Engagement SDK to send push notifications to your Android app users. Push notifications help you engage users with timely messages, promotions, and updates.

## Prerequisites

Before you implement push notifications, complete these tasks:

- [Set up Firebase Cloud Messaging (FCM)](https://developer.salesforce.com/docs/marketing/before-you-begin/engagement_sdk_guides_before_you_begin_prereqs.md#configure-google-firebase-for-android) in your Google Developer account
- [Integrate the SDK for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_android/engagement_sdk_guide_integrate_android.md)
- Configure your Android app in Marketing Cloud Engagement

## Getting Started

For Android 13 and later, [request runtime notification permission](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_permission_request.md) before your app can display notifications.

## Customization

You can customize the content and behaviors of the notifications that you send. The SDK supports these customizations for Android push notifications:

- [Customize Push Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize_basic.md) — Customize notifications, launch intents, and tap actions
- [Advanced Push Notification Customization](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize_full_control.md) — Manage all aspects of notification display properties, tap actions, notification channel creation, and launch intent actions
- [Custom Notification Channels](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_custom_notification.md) — Create custom notification channels for Android 8.0 and later
- [Interactive Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_button_carousel.md) — Configure actions for button taps and carousel image interactions
- [Notification Segmentation](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_subsegments_send.md) — Implement logic to determine whether to display a notification based on user preferences, login status, or other factors

## Analytics

To track the delivery and performance of your notifications, [enable push analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_push_analytics_enable.md) in your app.
