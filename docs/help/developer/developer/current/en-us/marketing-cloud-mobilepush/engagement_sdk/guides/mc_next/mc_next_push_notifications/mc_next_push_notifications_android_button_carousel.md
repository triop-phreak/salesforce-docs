---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c960e3088587aa1f507cb8810db28267c750f20e1b0a84f2c9cf5f209ae03a9
title: Configure Button and Carousel Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_android_button_carousel.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_android_button_carousel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 721b6d16e7b5c20b3d2f7aa0fc1f8c58a1095b474cd341170d7e333b75f109c1
products:
  - Marketing Cloud Engagement
---
# Configure Button and Carousel Actions

Marketers can configure the action when an end user taps a button or a carousel image in a push notification. The actions for Web URL and App URL require that you implement `UrlHandler` as a new SDK initialization method.

This example shows how to configure the SDK to handle button and carousel clicks in push messages.

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushFeatureModuleConfig = PushFeatureConfig.builder().apply {
    // Other configuration values
    setUrlHandler(UrlHandler { context, url, _ ->
      PendingIntent.getActivity(
        context,
        Random().nextInt(),
        Intent(Intent.ACTION_VIEW, url.toUri()),
        PendingIntent.FLAG_UPDATE_CURRENT
      )
    })
  }.build()
}) {
  // Handle initialization status
}
```
