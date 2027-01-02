---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89d05a61fb1ad494b66598fcdc414a94c9dcbddfa65759bed82148dd64b38f6d
title: Advanced Push Notification Customization for the Android SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_android_customize_full_control.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize_full_control.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 333e6dd147ed7ede3847ae75ae10e92e0d231882fc9d04afddd485923fb355a1
products:
  - Marketing Cloud Engagement
---
# Advanced Push Notification Customization for the Android SDK

When providing a builder to the [NotificationCustomizationOptions](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-customization-options/index.html) class, you’re responsible for managing all aspects of the notification’s display properties and tap actions, including Notification Channel creation, Launch Intent action, and so on.

You can access the [NotificationCompat.Builder](https://developer.android.com/reference/androidx/core/app/NotificationCompat.Builder) that would have been used by the SDK and use it as a baseline for modifications. Additionally, the SDK can create a default [`NotificationChannel`](https://developer.android.com/reference/android/app/NotificationChannel) for your application.

**note:** To have Marketing Cloud Engagement collect notification open analytics for your notifications, wrap your `PendingIntent` in the SDK’s analytics helper method [NotificationManager.redirectForAnalytics()](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-companion/redirect-intent-for-analytics.html).


**SDK v10+**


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


**SDK v8**


```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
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
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```


**SDK v7**


```java
MarketingCloudSdk.init(applicationContext as Application, MarketingCloudConfig.builder().apply {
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
}.build(applicationContext)) { status ->
  // TODO Handle initialization status
}
```


