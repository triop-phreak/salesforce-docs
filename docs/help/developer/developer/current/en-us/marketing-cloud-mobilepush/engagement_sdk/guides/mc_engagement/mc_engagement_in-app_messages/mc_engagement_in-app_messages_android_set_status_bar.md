---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6bd178b30a5915f630be6c5e2dd9f78b170db58a9d85ec87e6daa7b77693068
title: Set Status Bar Color
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_android_set_status_bar.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_set_status_bar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf1983d5fd58e41e565ff93e6f5f13c581a8618043a34c4e521206ac0dea810a
products:
  - Marketing Cloud Engagement
---
# Set Status Bar Color

Configure your app so that the Android OS matches the color scheme of your app.

The SDK doesn’t use [AppCompatActivity](https://developer.android.com/reference/androidx/appcompat/app/AppCompatActivity). As a result, the OS doesn’t inherit the status bar of your app color automatically. Instead, you must define a custom status bar color. The SDK applies this color on Android 5 (Lollipop) and later.


**SDK v11**


Use this code to set the status bar color in version 11 of the SDK for Android.

```java
// set at configuration time
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder().apply {
   setStatusBarColor(
      ContextCompat.getColor(this as Context, R.color.colorPrimary)
    )
  }.build()
})

// OR set after configuration time
InAppMessagingFeature.requestSdk { inAppMessagingFeatureModule ->
  inAppMessagingFeatureModule.getInAppMessageManager().setStatusBarColor(
    ContextCompat.getColor(this as Context, R.color.colorPrimary)
  )
}
```


**SDK v10**


Use this code to set the status bar color in version 10 of the SDK for Android.

```java
MarketingCloudSdk.requestSdk { engagementSdk ->
  engagementSdk.inAppMessageManager.setStatusBarColor(
    ContextCompat.getColor(this as Context, R.color.colorPrimary)
  )
}
```


**SDK v8**


Use this code to set the status bar color in version 8 of the SDK for Android.

```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    it.inAppMessageManager.setStatusBarColor(
      ContextCompat.getColor(this as Context, R.color.colorPrimary)
    )
  }
}
```


**SDK v7**


Use this code to set the status bar color in version 7 of the SDK for Android.

```java
MarketingCloudSdk.requestSdk { sdk->
  sdk.inAppMessageManager.setStatusBarColor(
    ContextCompat.getColor(this as Context, R.color.colorPrimary)
  )
}
```


