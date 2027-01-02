---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be2d60397e85bd307b5701a85bb11cf210192412ee28cc7cb9bc6670414e602b
title: Configure the React Native Plugin for Android Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_development_frameworks/mc_engagement_development_frameworks_react_native_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_react_native_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27ddf1169b500841a761a5e27276ba66a590ab597a99260ab68ba0c00c6a9fa9
products:
  - Marketing Cloud Engagement
---
# Configure the React Native Plugin for Android Apps

After you install and configure the React Native plugin, configure the plugin to enable push support for the Android platform.

**important:** For new React Native integrations, use the [React Native Unified Plugin Setup](https://developer.salesforce.com/docs/marketing/unified_modules/hybrid-frameworks/react-native/unified-react-native-setup.md).

This topic is intended for customers who use the existing React Native plugin for Marketing Cloud Engagement.

## Prerequisites

Before you configure the React Native plugin for Android apps, make sure that the plugin is installed and configured for your app. See [Marketing Cloud React Native Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_react_native.md).

## Add the Repository

Add the repository to your `build.gradle` file.

```
allprojects {
  repositories {
    maven { url "https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/repository" }
    //... Other repos
  }
}
```

## Provide FCM Credentials

To enable push support for Android, provide your FCM credentials by placing the `google-services.json` file in the `android/app` directory.

1. Download the `google-services.json` file from your app’s [Firebase console](https://console.firebase.google.com/) and place it in your project’s `android/app` directory.
2. Include the Google Services plugin in your `android/build.gradle` file.

   ```
buildscript {
     repositories {
       google() // Google’s Maven repository
     }

     dependencies {
       // ...
       // Add this line:
       classpath 'com.google.gms:google-services:4.3.15'
     }
   }
```

3. Add the plugin to your `build.gradle` file.

   ```
// Add the google services plugin to your build.gradle file
   apply plugin: 'com.google.gms.google-services'
```

## Configure the SDK

Configure the SDK in your main application class.

**note:** React Native templates default to Kotlin (`MainApplication.kt`). However, older templates still support Java (`MainApplication.java`). When you configure the SDK, select the file type that matches your project.

```java
import android.content.Context
import android.util.Log
import com.salesforce.marketingcloud.MarketingCloudConfig
import com.salesforce.marketingcloud.notifications.NotificationCustomizationOptions
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig

override fun onCreate() {
  super.onCreate()

  SFMCSdk.configure(this as Context, SFMCSdkModuleConfig.build {
      pushModuleConfig = MarketingCloudConfig.builder()
          .setApplicationId("{MC_APP_ID}")
          .setAccessToken("{MC_ACCESS_TOKEN}")
          .setSenderId("{FCM_SENDER_ID_FOR_MC_APP}")
          .setMarketingCloudServerUrl("{MC_APP_SERVER_URL}")
          .setNotificationCustomizationOptions(
              NotificationCustomizationOptions.create(R.drawable.ic_notification)
          )
          .setAnalyticsEnabled(true)
          .build(this@MainApplication)
  }) { initializationStatus ->
      Log.e("TAG", "STATUS $initializationStatus")
      if (initializationStatus.status == 1) {
          Log.e("TAG", "STATUS SUCCESS")
      }
  }

  // ... The rest of the onCreate method
}
```

<details>
  <summary>View Java code example</summary>

```java
import android.content.Context;
import android.util.Log;
import com.salesforce.marketingcloud.MarketingCloudConfig;
import com.salesforce.marketingcloud.notifications.NotificationCustomizationOptions;
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk;
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig;

@Override
public void onCreate() {
  super.onCreate();

  SFMCSdk.configure((Context) this, SFMCSdkModuleConfig.build(builder -> {
      builder.setPushModuleConfig(MarketingCloudConfig.builder()
              .setApplicationId("{MC_APP_ID}")
              .setAccessToken("{MC_ACCESS_TOKEN}")
              .setSenderId("{FCM_SENDER_ID_FOR_MC_APP}")
              .setMarketingCloudServerUrl("{MC_APP_SERVER_URL}")
              .setNotificationCustomizationOptions(NotificationCustomizationOptions.create(R.drawable.ic_notification))
              .setAnalyticsEnabled(true)
              .build(this));

      return null;
  }), initializationStatus -> {
      Log.e("TAG", "STATUS "+initializationStatus);
      if (initializationStatus.getStatus() == 1) {
          Log.e("TAG", "STATUS SUCCESS");
      }
      return null;
  });

    // ... The rest of the onCreate method
}
```

</details>

To customize push notification functionality for Android apps, see the [notification customization guide](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_android_customize.md).

To implement the Carousel and Button actions features introduced in version 9 of the SDK, see [Configure Button and Carousel Actions](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_android_button_carousel.md).
