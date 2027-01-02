---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57522644435617a0d9da7c2ff88513754f58450fe03cdda49b611f72e4120af4
title: Configure Button and Carousel Actions for Android Push Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_android_button_carousel.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_button_carousel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 372be3342d14113b06bffb9a74aa1a9ff6dd845b3cabb769ffb6b56a02f9beb5
products:
  - Marketing Cloud Engagement
---
# Configure Button and Carousel Actions for Android Push Notifications

Marketers can configure the action when an end user taps a button or a carousel image in a push notification. The actions for Web URL and App URL require that you implement `UrlHandler` as a new SDK initialization method.

This example shows how to configure the SDK to handle button and carousel clicks in push messages.

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
    setApplicationId("{mc_application_id}")
    setAccessToken("{mc_access_token}")
    setSenderId("{fcm_sender_id}")
    setMarketingCloudServerUrl("{marketing_cloud_url}")
    setMid("{mid}")
    setNotificationCustomizationOptions("{your instance of NotificationCustomizationOptions}")

    // Tell the SDK how to handle button & Carousel clicks in a Push Notification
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
