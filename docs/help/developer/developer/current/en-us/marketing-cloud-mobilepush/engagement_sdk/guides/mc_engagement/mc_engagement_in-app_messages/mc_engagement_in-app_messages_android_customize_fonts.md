---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a02045fcca746a203438fb90b7c0ec7ded840848ffc3cba0cbf52dd4cdf0eb2
title: Customize Fonts for In-App Messages on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_android_customize_fonts.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_customize_fonts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fc01255da95954da61d7681e7990823a0ed81cdc40580a385fae63d04545658
products:
  - Marketing Cloud Engagement
---
# Customize Fonts for In-App Messages on Android

By default, in-app messages use the system font of the user’s device. Override the default font face to customize the appearance of the title, body, and button labels for your in-app message. The design of the message determines the font size, so you can’t change it.

To set the display font, pass the SDK a valid [TypeFace](https://developer.android.com/reference/android/graphics/Typeface) for the device’s installed fonts, or your app’s custom fonts.


**SDK v11**


Use this code to customize fonts in version 11 of the SDK for Android.

```java
// set at configuration time
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder().apply {
    setTypeface(appFontFace)
  }.build()
})

// OR set after configuration time
InAppMessagingFeature.requestSdk { inAppMessagingFeatureModule ->
  inAppMessagingFeatureModule.getInAppMessageManager().setTypeface(appFontFace)
}
```


**SDK v10**


Use this code to customize fonts in version 10 of the SDK for Android.

```java
MarketingCloudSdk.requestSdk { engagementSdk ->
  engagementSdk.inAppMessageManager.setTypeface(appFontFace)
}
```


**SDK v8**


Use this code to customize fonts in version 8 of the SDK for Android.

```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    it.inAppMessageManager.setTypeface(appFontFace)
  }
}
```


**SDK v7**


Use this code to customize fonts in version 7 of the SDK for Android.

```java
MarketingCloudSdk.requestSdk { sdk->
  sdk.inAppMessageManager.setTypeface(appFontFace)
}
```


