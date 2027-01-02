---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17d3b75e138cf77b572fbbaea4bb66022e1eedbc25a2653119556405831d1911
title: Customize Push Notifications for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_android_customize_basic.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_customize_basic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fb824ad4c97de4741cd56a043991063e1e311a5f8727d62869e2f68c1d456ed
products:
  - Marketing Cloud Engagement
---
# Customize Push Notifications for Android

The `NotificationCustomizationOptions` class of the Salesforce Engagement SDK facilitates push notification customization through a [NotificationChannelIdProvider](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-notification-channel-id-provider/index.html), enabling the assignment of a specific [Notification Channel](https://developer.android.com/develop/ui/views/notifications/channels) for each `NotificationMessage`.

Additionally, [NotificationLaunchIntentProvider](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-notification-launch-intent-provider/index.html) defines the action to take when a user taps a [NotificationMessage](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushmodelsmodule/com.salesforce.marketingcloud.pushmodels/-notification-message/index.html), alongside your application’s notification icon.

**note:** When you target apps that run Android 12 or later, specify the mutability of your Pending Intent. See _Android Developer Documentation_: [Intents and Intent Filters](https://developer.android.com/guide/components/intents-filters#DeclareMutabilityPendingIntent).


**SDK v10+**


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


**SDK v8**


```
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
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
                Intent(Intent.ACTION_VIEW, Uri.parse(url)),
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
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```


**SDK v7**


```
MarketingCloudSdk.init(applicationContext as Application, MarketingCloudConfig.builder().apply {
  // Other configuration values
  setNotificationCustomizationOptions(
    NotificationCustomizationOptions.create(R.drawable.ic_notification_icon,
      NotificationManager.NotificationLaunchIntentProvider { context, notificationMessage ->
        val requestCode = Random().nextInt()
        val url = notificationMessage.url()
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
              Intent(Intent.ACTION_VIEW, Uri.parse(url)),
              PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
        }
      },
      NotificationManager.NotificationChannelIdProvider { context, notificationMessage ->
        if (TextUtils.isEmpty(notificationMessage.url())) {
          NotificationManager.createDefaultNotificationChannel(context)
        } else {
          "UrlNotification"
        }
      }
    )
  )
}.build(applicationContext)) {
  // TODO handle initialization status
}
```



### Icons

The SDK supports icons in various notification elements, including small icons (in the status bar and notification header), large icons (in the notification body) and rich button icons.

You can use icons by placing icon files in the PNG format inside `drawables-**hdpi` folders within your client app’s resources. The SDK then references these icons by their resource names (for example, `ic_notification_icon`).

Here’s how you can configure and set icons:

- Small icons: Provide the resource ID within `NotificationCustomizationOptions` when using `MarketingCloudConfigBuilder`. Alternatively, you can specify the icon’s resource name directly in the Engagement UI.
- Large icons: Provide the resource name and optional public URL for remote retrieval in the Engagement UI.
- Rich button icons: Provide the resource names in the Engagement UI.

For example, to use an icon named `ic_notification_icon.png`, place it in the appropriate `drawables-**hdpi` folder. Then, provide `ic_notification_icon` as the resource name on the Engagement UI. If its a small icon, you can also specify the resource ID in `NotificationCustomizationOptions` when using `MarketingCloudConfigBuilder`.

### Sound

You can customize notification channels by setting priorities, colors, and sounds. To use a custom sound in notifications, follow these steps:

1. Add the sound file to the app’s `res/raw/` folder.
2. Create a notification channel for the audio file and configure it in the code using `NotificationChannelIdProvider`. This sample code creates a notification channel named `myaudio`, enables badges and lights, and sets a default importance level.

   ```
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
           Uri.parse("android.resource://${context.packageName}/${context.resources.getIdentifier("custom","raw", context.packageName)}"),
           AudioAttributes.Builder().setUsage(
             AudioAttributes.USAGE_NOTIFICATION_EVENT
           ).build()
         )
       })
     }
```

3. In the Marketing Cloud Engagement UI, set the sound file name and extension in the **Custom** section of Sound settings.

   Custom sounds can use these file formats: `.mp3`, `.wav`, `.aac`, `.m4a`

This sample code configures the SDK for an Android application. It sets up notification customization options, including the small icon, launch intent, and notification channel ID.

```
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setNotificationCustomizationOptions(
    // Set small icon via NotificationCustomizationOptions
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
                Intent(Intent.ACTION_VIEW, Uri.parse(url)),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
              )
          }
        },
        NotificationManager.NotificationChannelIdProvider { context, notificationMessage ->
          if (TextUtils.isEmpty(notificationMessage.url)) {
            NotificationManager.createDefaultNotificationChannel(context)
          } else if(notificationMessage.sound == NotificationMessage.Sound.CUSTOM) {
            notificationMessage.soundName  // This will be myaudio if sound sent with push is myaudio.mp3
          } else {
            "UrlNotification"
          }
        }
      )
    )
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```
