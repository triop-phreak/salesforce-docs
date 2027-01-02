---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e699f10d61a0685df122fc775eb1381e28a7b7822f8bc2ad7236baab27a9a42b
title: Implement Default and Custom Notification Channels for the Android SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_android_custom_notification.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_custom_notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31cc01f37ca4cd05986a52fea0fd799a03e721c525c19cba358b8fd33bfc8c4d
products:
  - Marketing Cloud Engagement
---
# Implement Default and Custom Notification Channels for the Android SDK

On devices that run Android 8.0 or later, the SDK creates a default notification channel called `marketing` to assign all notifications to it. To change the name of the default channel, set a string resource value for `mcsdk_default_notification_channel_name`.

After the SDK creates the `NotificationChannel`, the channel isn’t updated unless your application calls [`NotificationManager#createDefaultNotificationChannel(Context context, boolean forceRecreate)`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-companion/create-default-notification-channel.html).

You can create custom notification channels and assign channels to each notification, as shown in these code examples.


**SDK v8+**


```java
val channelId = "my_custom_channel"

if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
  (getSystemService(Context.NOTIFICATION_SERVICE) as android.app.NotificationManager).createNotificationChannel(
    NotificationChannel(
      channelId,
      "Marketing Messages",
      android.app.NotificationManager.IMPORTANCE_DEFAULT
    )
  )
}

SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration options
    setNotificationCustomizationOptions(
      NotificationCustomizationOptions.create(
        R.drawable.ic_notification_icon,
        null,
        NotificationManager.NotificationChannelIdProvider { context, notificationMessage ->
          // Whatever custom logic required to determine which channel should be used for the message.
          channelId
        }
      )
    )
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```


**SDK v7**


```java
val channelId = "my_custom_channel"

if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
  (getSystemService(Context.NOTIFICATION_SERVICE) as android.app.NotificationManager).createNotificationChannel(
    NotificationChannel(
      channelId,
      "Marketing Messages",
      android.app.NotificationManager.IMPORTANCE_DEFAULT
    )
  )
}

MarketingCloudSdk.init(applicationContext as Application, MarketingCloudConfig.builder().apply {
  // Other configuration options
  setNotificationCustomizationOptions(
    NotificationCustomizationOptions.create(
      R.drawable.ic_notification_icon,
      null,
      NotificationManager.NotificationChannelIdProvider { context, notificationMessage ->
        // Whatever custom logic required to determine which channel should be used for the message.
        channelId
      }
    )
  )
}.build(applicationContext)) {
  // TODO handle initialization status
}
```



To assign a notification to a channel, implement the SDK [NotificationChannelIdProvider](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-notification-channel-id-provider/index.html) interface. Ensure that you include a channel with your message. Otherwise, the app doesn’t display the message to the recipient.

You can customize channel priority, colors, and sounds. To use custom sounds, give each channel its own sound configuration while creating it. You can’t use sounds with the SDK default channel option.
