---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00a016105aa479675b0fd8d396e58083cf30a931fa2a9fb6065725671ea5cd97
title: Full Control Push Notification Customization for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_android_customize_full_control.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_android_customize_full_control.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c47402e3b41a75a3a40496220eb32c116852890bcc19b773cdb12c385396addd
products:
  - Marketing Cloud Engagement
---
# Full Control Push Notification Customization for Android

When you provide a builder to the [NotificationCustomizationOptions](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-customization-options/index.html) class, you're responsible for managing all aspects of the notification's display properties and tap actions, including Notification Channel creation, Launch Intent action, and so on.

You can access the [NotificationCompat.Builder](https://developer.android.com/reference/androidx/core/app/NotificationCompat.Builder) that the SDK would otherwise use, and modify it as a baseline. The SDK can also create a default [NotificationChannel](https://developer.android.com/reference/android/app/NotificationChannel) for your app.

With a builder, the SDK doesn't choose a notification channel or apply the channel that the message specifies. Set the channel on the builder that you return. To use the channel that the message specifies, read `notificationMessage.channelId`, and check that the channel exists on the device before you set it. See [How the SDK Chooses a Notification Channel](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_android_custom_notification.md#how-the-sdk-chooses-a-notification-channel).

This example starts from the builder that `getDefaultNotificationBuilder()` returns and sets the channel by passing `createDefaultNotificationChannel(context)` to it. The `redirectIntentForAnalytics()` call wraps the content intent so that the SDK records analytics when a user taps the notification.

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushFeatureModuleConfig = PushFeatureConfig.builder().apply {
    // Other configuration values
    setNotificationCustomizationOptions(
      NotificationCustomizationOptions.create { context, notificationMessage ->
        val builder = NotificationManager.getDefaultNotificationBuilder(
          context,
          notificationMessage,
          NotificationManager.createDefaultNotificationChannel(context),
          R.drawable.ic_notification_icon
        )
        builder.setContentIntent(
          NotificationManager.redirectIntentForAnalytics(
            context,
            PendingIntent.getActivity(
              context,
              Random().nextInt(),
              Intent(context, MainActivity::class.java),
              PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            ),
            notificationMessage,
            true
          )
        )
      }
    )
  }.build()
}) {
  // Handle initialization status
}
```
