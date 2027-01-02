---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be0194a0140094ca99657a24534ccdb7affd819f606308b7bef69b85beea8e64
title: Upgrade Android to SDK Version 9
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v9.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v9.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 373a2f4419af846fdf3b58dc94598209eb426b9260136d8714d403e981425ad4
products:
  - Marketing Cloud Engagement
---
# Upgrade Android to SDK Version 9

Version 9 of the Android SDK brings improvements over previous versions, including new interactive notification features, better delivery tracking, and enhanced inbox messaging options.

If your app uses version 7 or 8 of the SDK, we recommend that you upgrade sequentially in this order: 7.x → 8.x → 8.2.x → 9.x. Skipping a major version can result in compatibility issues.

## Add the New MobilePush Android SDK

To upgrade to version 9, add the SDK as a dependency to your build.gradle file, as shown in this example.

```java
implementation("com.salesforce.marketingcloud:marketingcloudsdk:9.x")
```

To use the latest SDK version, replace 9.x with the latest version number available on the [Change Log](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_changelog.md).

## Use RemoteViews for Carousel Notifications

Version 9 and later of the SDK use `RemoteViews` to render carousel notifications and standard notifications. These notifications include buttons that you define in Content Builder. For best results, don’t override the SDK’s `RemoteViews` implementation. Don’t use `NotificationCompat.Builder.setContentView`, which can interfere with the way that the SDK renders content.

For information about configuring the action that occurs when a user taps a button or a carousel image, see [Configure Button and Carousel Actions](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_android_button_carousel.md).

## Handle Nullable URL Property in Inbox

In version 9 and later, the `url` field in the `InboxMessage` object can be null. As a result, it doesn’t always contain a link to a CloudPages page for Inbox 2.0. Configure your app to handle this case by checking for null values before using the `url` field.

For more information, see [Implement Inbox Messaging on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_inbox_messages/mc_engagement_inbox_messages_android.md).
