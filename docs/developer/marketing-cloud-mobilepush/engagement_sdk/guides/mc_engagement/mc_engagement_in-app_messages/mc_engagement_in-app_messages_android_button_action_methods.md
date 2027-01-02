---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cbe0f99387f68b794c2961162e77c9688dc64e69e63fb819c973aaa513e3868
title: Required Methods for Button Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_android_button_action_methods.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_button_action_methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c4182fb696aa4a8df0e83bc93a4653289d05dd63bd9c5acd121071a7bfb4b3d
products:
  - Marketing Cloud Engagement
---
# Required Methods for Button Actions

Marketers can configure the action that occurs when an end user taps a button on an in-app message. The SDK handles actions for `Notification Settings` and `Location Settings`, while actions for `Web URL` and `App URL` require that you implement [`UrlHandler`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/common/com.salesforce.marketingcloud/-url-handler/index.html) as a new SDK initialization method.

These examples show how to configure the SDK to handle button clicks in in-app messages.


**SDK v11**


```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder().apply {
    // Other configuration options
    // Tell the SDK how to handle button clicks in an In-App Message
    setUrlHandler { context, url, _ ->
      getActivity(
        context,
        Random().nextInt(),
        Intent(Intent.ACTION_VIEW, url.toUri()),
        PendingIntent.FLAG_UPDATE_CURRENT
      )
    }
  }.build()
}) {
  // TODO handle initialization status
}
```


**SDK v10**


```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
    engagementModuleConfig = MarketingCloudConfig.builder().apply {
        // Other configuration options
        // Tell the SDK how to handle button clicks in an In-App Message
        setUrlHandler(UrlHandler { context, url, _ ->
            PendingIntent.getActivity(
                context,
                Random().nextInt(),
                Intent(Intent.ACTION_VIEW, url.toUri()),
                PendingIntent.FLAG_UPDATE_CURRENT
            )
        })
    }.build(applicationContext)
}) {
    // TODO handle initialization status
}
```


**SDK v8**


```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
    setApplicationId("{mc_application_id}")
    setAccessToken("{mc_access_token}")
    setSenderId("{fcm_sender_id}")
    setMarketingCloudServerUrl("{marketing_cloud_url}")
    setMid("{mid}")
    setNotificationCustomizationOptions("{your instance of NotificationCustomizationOptions}")

    // Tell the SDK how to handle button clicks in an In-App Message
    setUrlHandler(UrlHandler { context, url, _ ->
      PendingIntent.getActivity(
        context,
        Random().nextInt(),
        Intent(Intent.ACTION_VIEW, Uri.parse(url)),
        PendingIntent.FLAG_UPDATE_CURRENT
      )
    })
    // Other configuration options
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```


**SDK v7**


```java
MarketingCloudSdk.init(applicationContext as Application, MarketingCloudConfig.builder().apply {
  setApplicationId("{mc_application_id}")
  setAccessToken("{mc_access_token}")
  setSenderId("{fcm_sender_id}")
  setMarketingCloudServerUrl("{marketing_cloud_url}")
  setMid("{mid}")
  setNotificationCustomizationOptions("{your instance of NotificationCustomizationOptions}")

  // Tell the SDK how to handle button clicks in an In-App Message
  setUrlHandler(UrlHandler { context, url, _ ->
    PendingIntent.getActivity(
      context,
      Random().nextInt(),
      Intent(Intent.ACTION_VIEW, Uri.parse(url)),
      PendingIntent.FLAG_UPDATE_CURRENT
    )
  })

  // Other configuration options

}.build(applicationContext)) {
  // TODO handle initialization status
}
```


