---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6faf8a31d79b748eb440d49b9bf61b6683d03c40f49ea8dfc8093b52d46e3504
title: Basic Push Notification Customization for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_android_customize_basic.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_android_customize_basic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b8d75f43ffb7b241f969dfff75430a9ed42b4f4845b287ffb9995a733f698fa
products:
  - Marketing Cloud Engagement
---
# Basic Push Notification Customization for Android

Use the `NotificationCustomizationOptions` class to customize push notifications. With a [`NotificationChannelIdProvider`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-notification-channel-id-provider/index.html), you can assign a specific [Notification Channel](https://developer.android.com/develop/ui/views/notifications/channels) to each `NotificationMessage`.

A [NotificationLaunchIntentProvider](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-notification-launch-intent-provider/index.html) defines the action to take when a user taps a [NotificationMessage](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/pushmodelsmodule/com.salesforce.marketingcloud.pushmodels/-notification-message/index.html). You also pass your app's notification icon.

When you provide a `NotificationChannelIdProvider`, your provider chooses the channel, and the SDK doesn't automatically apply the channel that the message specifies. To use that channel, read `notificationMessage.channelId` in your provider. To let the SDK choose the channel, pass `null` for the provider. See [How the SDK Chooses a Notification Channel](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_android_custom_notification.md#how-the-sdk-chooses-a-notification-channel).

**note:** When you target apps that run Android 12 or later, specify the mutability of your Pending Intent. See _Android Developer Documentation_: [Intents and Intent Filters](https://developer.android.com/guide/components/intents-filters#DeclareMutabilityPendingIntent).

This example passes both providers to `NotificationCustomizationOptions.create()`. The `NotificationLaunchIntentProvider` opens the message URL, or `MainActivity` when the message has no URL. The `NotificationChannelIdProvider` returns the SDK default channel for messages without a URL and the `UrlNotification` channel for messages with a URL. Create the `UrlNotification` channel in your app before the SDK displays a notification, because Android doesn't display a notification whose channel doesn't exist. See [Implement Default and Custom Notification Channels](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_android_custom_notification.md#custom-configuration).

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  this.pushFeatureModuleConfig = PushFeatureConfig.builder().apply {
    // Other configuration values
    setNotificationCustomizationOptions(
      NotificationCustomizationOptions.create(R.drawable.ic_notification_icon,
        NotificationManager.NotificationLaunchIntentProvider { context, notificationMessage ->
          val requestCode = Random().nextInt()
          val url = notificationMessage.url
          when {
              url.isNullOrEmpty() ->
                  PendingIntent.getActivity(
                    context,
                    requestCode,
                    Intent(context, MainActivity::class.java),
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                  )
              else ->
                  PendingIntent.getActivity(
                    context,
                    requestCode,
                    Intent(Intent.ACTION_VIEW, url.toUri()),
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
                  )
          }
        },
        NotificationManager.NotificationChannelIdProvider { context, notificationMessage ->
          if (TextUtils.isEmpty(notificationMessage.url)) {
            NotificationManager.createDefaultNotificationChannel(context)
          } else {
            "UrlNotification"
          }
        }
      )
    )
  }.build()
  })
{
  // Handle initialization status
}
```

## Icons

The Mobile App Messaging SDK supports icons in multiple notification elements, including small icons in the status bar and notification header, large icons in the notification body, and rich button icons.

To use icons, place icon files in the PNG format inside `drawables-**hdpi` folders within your client app's resources. The SDK then references these icons by their resource names (for example, `ic_notification_icon`).

For example, to use an icon named `ic_notification_icon.png`, place it in the appropriate `drawables-**hdpi` folder. Then, provide `ic_notification_icon` as the resource name. If it's a small icon, you can also specify the resource ID in `NotificationCustomizationOptions` when you use `MarketingCloudConfigBuilder`.

## Sound

You can set priorities, colors, and sounds on notification channels. To use a custom sound in notifications:

1. Add the sound file to the app's `res/raw/` folder.
2. Create a notification channel that plays the sound file. This code example creates a notification channel with the ID `myaudio`, enables badges and lights, and sets a default importance level.

```java
/*
Create a notification channel for the audio file
*/
if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
  androidNotificationManager.createNotificationChannel(
    NotificationChannel(
      "myaudio", "myaudio",
      AndroidNotificationManager.IMPORTANCE_DEFAULT
    ).apply {
      setShowBadge(true)
      enableLights(true)
      setSound(
        Uri.parse(
          "android.resource://${context.packageName}/${context.resources.getIdentifier("custom","raw", context.packageName)}"
        ),
        AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION_EVENT).build()
      )
    }
  )
}
```

3. In your `NotificationChannelIdProvider`, return the ID of the sound channel for messages that use a custom sound. In this example, the provider checks the sound first and returns `myaudio` for any message whose sound is `NotificationMessage.Sound.CUSTOM`. On Android 8.0 and later, the channel determines the sound, so a custom-sound message that goes to another channel plays that channel's sound.

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  this.pushFeatureModuleConfig = PushFeatureConfig.builder().apply {
    // Other configuration values
    setNotificationCustomizationOptions(
      NotificationCustomizationOptions.create(R.drawable.ic_notification_icon,
        NotificationManager.NotificationLaunchIntentProvider { context, notificationMessage ->
          val requestCode = Random().nextInt()
          val url = notificationMessage.url
          when {
            url.isNullOrEmpty() ->
              PendingIntent.getActivity(
                context,
                requestCode,
                Intent(context, MainActivity::class.java),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
              )
            else ->
              PendingIntent.getActivity(
                context,
                requestCode,
                Intent(Intent.ACTION_VIEW, url.toUri()),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
              )
          }
        },
        NotificationManager.NotificationChannelIdProvider { context, notificationMessage ->
          when {
            notificationMessage.sound == NotificationMessage.Sound.CUSTOM -> "myaudio"
            TextUtils.isEmpty(notificationMessage.url) ->
              NotificationManager.createDefaultNotificationChannel(context)
            else -> "UrlNotification"
          }
        }
      )
    )
  }.build()
}) {
  // Handle initialization status
}
```
