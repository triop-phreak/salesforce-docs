---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5fd550ceface29431497ee04049488c8d8e4fbbadb2785e9d420545e7c15e05
title: Configure the Flutter Plugin for Android Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_development_frameworks/mc_engagement_development_frameworks_flutter_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_flutter_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e1d8f192397ebd4ea319f2f5ff41b89862ac901624432321337dceae76dbc7a
products:
  - Marketing Cloud Engagement
---
# Configure the Flutter Plugin for Android Apps

After you install and configure the Flutter plugin, configure it to enable push support for the Android platform.

**important:** For new Flutter integrations, use the [Unified Flutter Setup](https://developer.salesforce.com/docs/marketing/unified_modules/hybrid-frameworks/flutter/flutter-setup.md), which works with both Marketing Cloud Engagement and Marketing Cloud Next.

This topic is intended for customers who use the existing Flutter plugin for Marketing Cloud Engagement.

The implementation steps vary depending on your app and the Flutter version it uses.

## Prerequisites

Install and configure the Flutter plugin. See [Marketing Cloud Flutter Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_flutter.md).

## Add the SDK Repository

To add the SDK repository to your project, add this code to your `android/build.gradle` file.

```groovy
allprojects {
    repositories {
        maven { url "https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/repository" }
    }
}
```

## Add the MarketingCloud SDK Dependency

To add the `marketingcloudsdk` dependency to your project, add this code to your `android/app/build.gradle` file.

```groovy
dependencies {
    implementation "com.salesforce.marketingcloud:marketingcloudsdk:9.0.+"
}
```

## Update Compile and Minimum Android SDK Versions

In your app’s `build.gradle` file, set the SDK version parameters to the versions listed in this table.

| Parameter                           | Version |
| ----------------------------------- | ------- |
| `compileSdk` or `compileSdkVersion` | `35`    |
| `minSdkVersion`                     | `23`    |

## Update Kotlin Version

Ensure the `org.jetbrains.kotlin.android` or `org.jetbrains.kotlin:kotlin-gradle-plugin` plugin is version `1.9.10` or later.

**important:** Depending on your Flutter implementation, the location for specifying the Kotlin version can differ. You can specify the Kotlin version in either `android/build.gradle` or `android/settings.gradle`.

### Provide Firebase Cloud Messaging Credentials

To enable push support for the Android platform, provide your Firebase Cloud Messaging (FCM) credentials by including the `google-services.json` file in your `config.xml` file.

1. Download the `google-services.json` file from your application’s [Firebase console](https://console.firebase.google.com/) and place it in your project’s `android/app` directory
2. To include the Google Services plugin, add this code to your `android/settings.gradle` file.

   ```
pluginManagement {
       buildscript {
           repositories {
               mavenCentral()
           }
           dependencies {
               classpath 'com.google.gms:google-services:4.3.2'
           }
       }
   }
```

   **note:** If `pluginManagement` isn’t present in your `settings.gradle`, add this dependency in `android/build.gradle` under the `buildscript` section. If the Gradle file doesn't have a `buildscript` section, add it.

3. To apply the plugin, add this code to your `android/app/build.gradle` file.

   **note:** This step can vary depending on your implementation.

   ```
plugins {
       id "com.google.gms.google-services"
   }
```

   If the `plugins` section doesn’t exist in your `android/app/build.gradle` file, add this code to the end of the file.

   ```
// Add the google services plugin to your build.gradle file
   apply plugin: 'com.google.gms.google-services'
```

## Update `MainApplication.kt`

**note:** If `MainApplication.kt` isn’t present in your app, create it by extending the `FlutterApplication` class. Additionally, update `AndroidManifest.xml`.

```
// add ".MainApplication" entry in main/AndroidManifest.xml

<application android:name=".MainApplication" ...>
```

Update `MainApplication.kt` in your app.

```
//MainApplication.kt

//YOUR_package

//rest of imports...
import android.util.Log
import com.salesforce.marketingcloud.MarketingCloudConfig
import com.salesforce.marketingcloud.notifications.NotificationCustomizationOptions
import com.salesforce.marketingcloud.sfmcsdk.InitializationStatus
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig
import io.flutter.app.FlutterApplication

class MainApplication : FlutterApplication() {

    //Update onCreate
    override fun onCreate() {
        super.onCreate()

        SFMCSdk.configure(
            applicationContext,
            SFMCSdkModuleConfig.build {
                pushModuleConfig =
                    MarketingCloudConfig.builder()
                        .apply {
                            //Update these details based on your MC config
                            setApplicationId("{MC_APP_ID}")
                            setAccessToken("{MC_ACCESS_TOKEN}")
                            setMarketingCloudServerUrl("{MC_APP_SERVER_URL}")
                            setSenderId("{FCM_SENDER_ID_FOR_MC_APP}")
                            setNotificationCustomizationOptions(
                                NotificationCustomizationOptions.create(
                                    R.mipmap.ic_launcher
                                )
                            )
                        }
                        .build(applicationContext)
            }
        ) { initStatus ->
            when (initStatus.status) {
                InitializationStatus.SUCCESS -> Log.d("SFMC", "SFMC SDK Initialization Successful")
                InitializationStatus.FAILURE -> Log.d("SFMC", "SFMC SDK Initialization Failed")
                else -> Log.d("SFMC", "SFMC SDK Initialization Status: Unknown")
            }
        }

        //rest of onCreate...
    }

    //rest of MainApplication...
}
```

To customize push functionality, see [Customize Push Notification Functionality for Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_android_customize.md).

To implement the Carousel and Button actions features introduced in Android SDK version 9.0.0, see [Configure Button and Carousel Actions](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_android_button_carousel.md).

### Declare Notification Permission

Update `AndroidManifest.xml` to declare the notification permission.

```
//AndroidManifest.xml
<manifest ...>
    //Add this line to declare the notification permission.
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>
    <application ...>
        ...
    </application>
</manifest>
```

## Handle URLs

The SDK doesn’t automatically present URLs from these sources.

- CloudPages URLs from push notifications
- OpenDirect URLs from push notifications
- Action URLs from in-app messages

To handle URLs from push notifications, follow these steps.

Navigate to `MainApplication.kt` and update `setNotificationCustomizationOptions` to include the code in this example.

1. Open `MainApplication.kt` in an editor.
2. In the `setNotificationCustomizationOptions` section, add these `import` statements.

   ```
import android.app.PendingIntent
   import android.content.Context
   import android.content.Intent
   import android.net.Uri
   import android.os.Build
   import com.salesforce.marketingcloud.notifications.NotificationManager
   import com.salesforce.marketingcloud.notifications.NotificationMessage
   import java.util.Random
```

3. Update `setNotificationCustomizationOptions` in `MarketingCloudConfig`.

   ```
//MainApplication.kt

   setNotificationCustomizationOptions(NotificationCustomizationOptions.create { context: Context, notificationMessage: NotificationMessage ->
       NotificationManager.createDefaultNotificationChannel(context).let { channelId ->
           NotificationManager.getDefaultNotificationBuilder(
               context,
               notificationMessage,
               channelId,
               R.mipmap.ic_launcher
           ).apply {
               setContentIntent(
                   NotificationManager.redirectIntentForAnalytics(
                       context,
                       getPendingIntent(context, notificationMessage),
                       notificationMessage,
                       true
                   )
               )
           }
       }
   })
```

4. Implement these methods in `MainApplication.kt`.

   ```
//MainApplication.kt

   private fun provideIntentFlags(): Int {
       return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
           PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
       } else {
           PendingIntent.FLAG_UPDATE_CURRENT
       }
   }

   private fun getPendingIntent(
       context: Context,
       notificationMessage: NotificationMessage
   ): PendingIntent {
       val intent = if (notificationMessage.url.isNullOrEmpty()) {
           context.packageManager.getLaunchIntentForPackage(context.packageName)
       } else {
           Intent(Intent.ACTION_VIEW, Uri.parse(notificationMessage.url))
       }
       return PendingIntent.getActivity(context, Random().nextInt(), intent, provideIntentFlags())
   }
```

### Handle URLs from In-App messages

To handle URLs from in-app messages, set the `setUrlHandler` in `MarketingCloudConfig` as shown in this example.

```
//MainApplication.kt

// Add import statement for UrlHandler
import com.salesforce.marketingcloud.UrlHandler

// Tell the SDK how to handle button clicks in an IAM
setUrlHandler(UrlHandler { context, url, _ ->
    PendingIntent.getActivity(
    context,
    Random().nextInt(),
    Intent(Intent.ACTION_VIEW, Uri.parse(url)),
    PendingIntent.FLAG_UPDATE_CURRENT
    )
})
```

Additionally, review the additional documentation on [URL Handling for Android](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/sdk-implementation/url-handling.html).

## Troubleshoot Your Android Setup

If you encounter errors related to Java sealed classes or dexing, add the `r8` dependency to your app. For more information about this error, see [Google’s IssueTracker](https://issuetracker.google.com/issues/290412574).

To add the `r8` dependency, update your app’s `settings.gradle` file.

**note:** If you don’t have `pluginManagement` in your `settings.gradle` file, update the `buildscript.dependencies` section of the `android/build.gradle` file.

```
pluginManagement {
    buildscript {
        repositories {
            mavenCentral()
        }
        dependencies {
            //Add the r8 dependency
            classpath 'com.android.tools:r8:8.2.42'

            //other dependencies
        }
    }
// rest of settings.gradle
}
```
