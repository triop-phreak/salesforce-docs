---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 597a5d06a1cc12cfd920b492cbef74848b7dfe427b73b8d3536b658bcec101f6
title: Implement Default and Custom Notification Channels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_android_custom_notification.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_android_custom_notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 697e12d4b7730081e20a225ed119dfa7d425700933fb12f1074fb694e2d58e34
products:
  - Marketing Cloud Engagement
---
# Implement Default and Custom Notification Channels

On devices that run Android 8.0 or later, the SDK creates a default notification channel and assigns all notifications to it. The channel's ID is `NotificationManager.DEFAULT_CHANNEL_ID`, and its name comes from the `mcsdk_default_notification_channel_name` string resource. The name appears in your app's notification settings, and you use the ID to refer to the channel in your code. To change the name of the default channel, set a string resource value for `mcsdk_default_notification_channel_name`.

After the SDK creates the `NotificationChannel`, the channel isn't updated unless your app calls [`NotificationManager#createDefaultNotificationChannel(Context context, boolean forceRecreate)`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-companion/create-default-notification-channel.html).

## How the SDK Chooses a Notification Channel

Starting with version 1.3.0 of the SDK, a push message can specify a notification channel. The `NotificationCustomizationOptions.create()` overload that you use determines whether the SDK or your app chooses the channel for each notification.

| Overload                                                                                                                                                                                                                                                                                         | Who Chooses the Channel              | Behavior                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [`create(smallIcon, launchIntentProvider, null)`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-customization-options/-companion/create.html)              | The SDK                              | The SDK uses the channel that the message specifies if that channel exists on the device. Otherwise, the SDK uses its default channel.     |
| [`create(smallIcon, launchIntentProvider, channelIdProvider)`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-customization-options/-companion/create.html) | Your `NotificationChannelIdProvider` | The SDK doesn't apply the message's channel automatically. To use it, read `notificationMessage.channelId` in your provider and return it. |
| [`create(notificationBuilder)`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-customization-options/-companion/create.html)                                | Your `NotificationBuilder`           | The SDK doesn't choose a channel. Set the channel on the `NotificationCompat.Builder` that you return.                                     |

This example `NotificationChannelIdProvider` uses the channel that the message specifies when that channel exists on the device. Otherwise, it falls back to the SDK default channel. The `getNotificationChannel()` call returns `null` when the requested channel doesn't exist on the device. Pass the provider as the third argument to `NotificationCustomizationOptions.create()`, as shown in [Custom Configuration](#custom-configuration).

```java
NotificationManager.NotificationChannelIdProvider { context, notificationMessage ->
  val requestedChannelId = notificationMessage.channelId
  val androidNotificationManager =
    context.getSystemService(android.app.NotificationManager::class.java)
  if (!requestedChannelId.isNullOrEmpty() &&
    androidNotificationManager.getNotificationChannel(requestedChannelId) != null
  ) {
    requestedChannelId
  } else {
    NotificationManager.createDefaultNotificationChannel(context)
  }
}
```

## Custom Configuration

To use custom notification channels, create each channel in your app, and then implement the SDK [`NotificationChannelIdProvider`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-notification-channel-id-provider/index.html) interface to assign a channel to each notification. Your provider must return the ID of a channel that exists on the device, because Android doesn't display a notification whose channel doesn't exist. To fall back to the SDK default channel, return the value of `NotificationManager.createDefaultNotificationChannel(context)`, as shown in the provider example in [How the SDK Chooses a Notification Channel](#how-the-sdk-chooses-a-notification-channel).

This example creates a channel with the ID `my_custom_channel` and assigns every notification to it.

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
   pushFeatureModuleConfig = PushFeatureConfig.builder().apply {
    // Other configuration options
    setNotificationCustomizationOptions(
      NotificationCustomizationOptions.create(
        R.drawable.ic_notification_icon,
        null,
        NotificationManager.NotificationChannelIdProvider { context, notificationMessage ->
          // Custom logic to determine which channel to use for the message.
          channelId
        }
      )
    )
  }.build()
}) {
  // TODO handle initialization status
}
```

**note:** You can customize channel priority, colors, and sounds. To use custom sounds, give each channel its own sound configuration when you create it. You can't use sounds with the SDK default channel option.

## Lock Screen Visibility

A channel's lock screen visibility setting limits the visibility of the notifications in it. On Android 8.0 and later, a message that requests public visibility appears in full on the lock screen only if its channel uses `Notification.VISIBILITY_PUBLIC`. The SDK default channel uses `Notification.VISIBILITY_PRIVATE`. To show public messages in full, create a channel with public visibility and return its ID from your provider. Notification templates that the SDK renders look the same on the lock screen whether the channel uses public or private visibility. See [`NotificationMessage.visibility`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushmodelsmodule/com.salesforce.marketingcloud.pushmodels/-notification-message/visibility.html).
