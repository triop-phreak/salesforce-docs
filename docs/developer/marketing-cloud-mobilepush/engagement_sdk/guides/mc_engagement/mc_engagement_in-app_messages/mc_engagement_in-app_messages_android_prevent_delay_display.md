---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d2e5016757799fce99319342ab1477a4e5746ec090463a7c76f556e04c9479d
title: Prevent or Delay Message Display
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_android_prevent_delay_display.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_prevent_delay_display.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec1ecd073d10653eab73a52a7b6a48cd2d25a0b4148c2d449db1285022e8c54e
products:
  - Marketing Cloud Engagement
---
# Prevent or Delay Message Display

Delay or prevent the display of an in-app message. For example, you can choose to prevent an in-app message from displaying during the loading process, sign-in flow, and other situations. To prevent or delay message display, set the [shouldShowMessage](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/should-show-message.html) method to return `false`.

You can capture data of any [in-app message](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingmodelsmodule/com.salesforce.marketingcloud.inappmessaging.models/-in-app-message/index.html) and use it to display the message at a later time. For example, you can present the message after the user successfully signs in by capturing the [ID](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingmodelsmodule/com.salesforce.marketingcloud.inappmessaging.models/-in-app-message/id.html) of the message and showing that message later.


**SDK v11**


Use this code to show a captured message later in version 11 of the SDK for Android.

```java
InAppMessagingFeature.requestSdk { inAppMessagingFeatureModule ->
  inAppMessagingFeatureModule.getInAppMessageManager().showMessage(blockedMessageId)
}
```


**SDK v10**


Use this code to show a captured message later in version 10 of the SDK for Android.

```java
MarketingCloudSdk.requestSdk { engagementSdk ->
  engagementSdk.inAppMessageManager.showMessage(blockedMessageId)
}
```


**SDK v8**


Use this code to show a captured message later in version 8 of the SDK for Android.

```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    it.inAppMessageManager.showMessage(blockedMessageId)
  }
}
```


**SDK v7**


Use this code to show a captured message later in version 7 of the SDK for Android.

```java
MarketingCloudSdk.requestSdk { sdk->
  sdk.inAppMessageManager.showMessage(blockedMessageId)
}
```


