---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36d4c398972b4013be57cbc68769b24f6d714166bb693d437a94f1e25a913da1
title: Location Messaging in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_location_messaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_location_messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0d5e9ff4c9da262dab94e223500c3c00dfd1ef8791ea26708aaf73724ac6713
products:
  - Marketing Cloud Engagement
---
# Location Messaging in Android Apps That Use SDK Version 10

The steps for implementing location messaging have changed in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md) -->. Then, use these code examples to update the location messaging code in your app.

## Enable Geofence Messaging During SDK Initialization

Use this code example to enable geofence messaging during SDK initialization.

```kotlin
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setGeofencingEnabled(true) // Enable Geofence messaging, default = false
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```

## Toggle Geofence Messaging at Runtime

Use this code example to toggle geofence messaging at runtime.

```kotlin
MarketingCloudSdk.requestSdk {
  //enable
  it.regionMessageManager.enableGeofenceMessaging()

  //disable
  it.regionMessageManager.disableGeofenceMessaging()
}
```
