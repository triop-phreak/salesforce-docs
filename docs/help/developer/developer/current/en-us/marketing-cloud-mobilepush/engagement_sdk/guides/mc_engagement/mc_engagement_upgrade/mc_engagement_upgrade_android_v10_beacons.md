---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5834c3a12d89fd2c6b4f71903621a8c653c762bcc0a4504806a9787a3ba48801
title: Beacon Messaging in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_beacons.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_beacons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8df8b10d26f45f6637315ec3cb7530eed1ff091bbc1b5a10b3b898316faa9369
products:
  - Marketing Cloud Engagement
---
# Beacon Messaging in Android Apps That Use SDK Version 10

The implementation for beacon messaging has been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md). Then, use this code example to update the beacon messaging code in your app.

## Enable Beacon Messaging During SDK Initialization

Use this code example to enable beacon messaging during SDK initialization.

```kotlin
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setProximityNotificationOptions(
      ProximityNotificationCustomizationOptions.create(
        R.mipmap.ic_notification_foreground
      )
    ) // required config to show foreground notification
    setProximityEnabled(true) // Enable Beacon messaging, default = false
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```

## Toggle Beacon Messaging at Runtime

Use this code example to toggle beacon messaging at runtime.

```kotlin
MarketingCloudSdk.requestSdk {
  //enable
  it.regionMessageManager.enableProximityMessaging()

  //disable
  it.regionMessageManager.disableProximityMessaging()
}
```
