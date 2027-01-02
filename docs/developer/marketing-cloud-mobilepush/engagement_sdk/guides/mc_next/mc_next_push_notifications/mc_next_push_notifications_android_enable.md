---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c2d2341a27b1aac35259b055e07c7f2406d91f8bb5c7821ee3253f79e06fe15
title: Enable Push Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_android_enable.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_android_enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebfebbb5de5e1c1ebf9b431fa333a2eb8e0a68297e159df2cea383b839b83b6f
products:
  - Marketing Cloud Engagement
---
# Enable Push Notifications

Use this code example to add support for push notifications to your app. Replace `YOUR_SENDER_ID` with the sender ID for your app. You can find the sender ID on the Project Settings page of the Firebase console.

```java
SFMCSdk.configure(this, SFMCSdkModuleConfig.build {
    // other config(s)
    this.pushFeatureModuleConfig = PushFeatureConfig.builder().apply {
        setSenderId("YOUR_SENDER_ID")
        setNotificationCustomizationOptions(
            PushNotificationCustomizationOptions.create(R.drawable.ic_notification)
        )
    }.build()
    // ...
}){ initializationStatus ->
    // Handle Initialization Status
}
```
