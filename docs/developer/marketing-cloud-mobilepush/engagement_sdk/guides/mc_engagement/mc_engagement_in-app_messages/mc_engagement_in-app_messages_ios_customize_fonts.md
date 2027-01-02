---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f7c083cd92b6fed21e81a8c2bfdf2dba703ee950c3cbf29de81b1837832ceee
title: Customize Fonts for In-App Messages on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_ios_customize_fonts.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_customize_fonts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb267c591d42e484e5ba79a3503068813f828dc87c24b80bfc83a92b02c30381
products:
  - Marketing Cloud Engagement
---
# Customize Fonts for In-App Messages on iOS

By default, in-app messages use your device’s system font. You can override the default font face to customize the appearance of an in-app message’s `title`, `body`, `button`, and `tertiary text` labels. However, you can’t change the font size because it’s defined by the design of the message.

To set the display font, use the `setInAppMessageFont` method to pass the SDK a valid font name. The font you specify must be installed on the device or be present in your app’s custom fonts.


**SDK v11**

Use this code to customize fonts in version 11 of the SDK for iOS.

```swift
InAppMessagingFeature.requestSdk { iam in
    iam?.setInAppMessageFont(name: "Zapfino")
}
```


**SDK v10**

Use this code to customize fonts in version 10 of the SDK for iOS.

```swift
MarketingCloudSdk.requestSdk { mc in
  mc?.setInAppMessage(fontName: "Zapfino")
}
```


**SDK v8.1**

Use this code to customize fonts in version 8.1 of the SDK for iOS.

```swift
SFMCSdk.requestPushSdk { mp in
  mp.setInAppMessage(fontName: "Zapfino")
}
```


**SDK v8.0**

Use this code to customize fonts in version 8.0 of the SDK for iOS.

```swift
// Make sure the SDK is operational
SFMCSdk.mp.setInAppMessage(fontName: "Zapfino")
```


**SDK v7**

Use this code to customize fonts in version 7 of the SDK for iOS.

```swift
MarketingCloudSDK.sharedInstance().sfmc_set(inAppMessageFontName: "Zapfino")
```



If the font isn’t found, the SDK returns `false` and uses the system font.
