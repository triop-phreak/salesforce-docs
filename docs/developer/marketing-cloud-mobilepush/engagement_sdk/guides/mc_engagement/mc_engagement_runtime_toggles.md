---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d48486c61b62124514456fc45c277d57cdfc81a56c5e3fecdb886de24039f7ff
title: Runtime Toggles
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_runtime_toggles.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_runtime_toggles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d14e587692c9da6287f73f2200f673c05cddc0c2ca5649ae70c0addb0bff025
products:
  - Marketing Cloud Engagement
---
# Runtime Toggles

Use runtime toggles to configure SDK features without reinitializing the SDK. Use runtime toggles to turn these features on or off:

- Analytics services
- Predictive intelligence (PI) analytics
- Inbox messaging
- Geolocation-based messaging
- Proximity-based messaging

Use runtime toggles to fine-tune the behavior of your app, adapt to changing requirements, and comply with privacy regulations. The SDK provides APIs for getting and setting the status of each feature.

These code examples show how to use runtime toggles.


**Android SDK v12**


For version 12 or later of the SDK for Android, use this code. In version 12, the inbox toggle is on `InboxFeature` instead of `InboxMessageManager`. The SDK saves the runtime choice, and it overrides the `setInboxEnabled` value in `InboxFeatureConfig` on later app launches.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->
  // Analytics
  engagementSdk.analyticsManager.enableAnalytics() // or disableAnalytics()
  engagementSdk.analyticsManager.areAnalyticsEnabled()

  engagementSdk.analyticsManager.enablePiAnalytics() // or disablePiAnalytics()
  engagementSdk.analyticsManager.arePiAnalyticsEnabled()

  // Messaging
  engagementSdk.regionMessageManager.enableGeofenceMessaging() // or disableGeofenceMessaging()
  engagementSdk.regionMessageManager.isGeofenceMessagingEnabled()

  engagementSdk.regionMessageManager.enableProximityMessaging() // or disableProximityMessaging()
  engagementSdk.regionMessageManager.isProximityMessagingEnabled()
}

// Inbox
InboxFeature.requestSdk { inboxFeature ->
  inboxFeature.enableInbox() // or disableInbox()
  inboxFeature.isInboxEnabled()
}
```


**iOS SDK v12**


For version 12 or later of the SDK for iOS, use this code. In version 12, the inbox toggle is on `InboxFeature` instead of the Marketing Cloud Engagement module. Turning off inbox messaging doesn't delete messages that the SDK already downloaded.

```swift
MarketingCloudSdk.requestSdk { mc in
    //Analytics
    mc?.setAnalyticsEnabled(_: Bool)
    mc?.isAnalyticsEnabled()

    mc?.setPiAnalyticsEnabled(_: Bool)
    mc?.isPiAnalyticsEnabled()

    //Messaging
    mc?.setLocationEnabled(_: Bool)
    mc?.isLocationEnabled()
}

// Inbox
InboxFeature.requestSdk { inbox in
    inbox?.setInboxEnabled(_: Bool)
    inbox?.isInboxEnabled()
}
```


**Android SDK v10 and v11**


For version 10 or 11 of the SDK for Android, use this code.

```java
MarketingCloudSdk.requestSdk { engagementSdk ->
  // Analytics
  engagementSdk.analyticsManager.enableAnalytics() // or disableAnalytics()
  engagementSdk.analyticsManager.areAnalyticsEnabled()

  engagementSdk.analyticsManager.enablePiAnalytics() // or disablePiAnalytics()
  engagementSdk.analyticsManager.arePiAnalyticsEnabled()

  // Messaging
  engagementSdk.inboxMessageManager.enableInbox() // or disableInbox()
  engagementSdk.inboxMessageManager.isInboxEnabled()

  engagementSdk.regionMessageManager.enableGeofenceMessaging() // or disableGeofenceMessaging()
  engagementSdk.regionMessageManager.isGeofenceMessagingEnabled()

  engagementSdk.regionMessageManager.enableProximityMessaging() // or disableProximityMessaging()
  engagementSdk.regionMessageManager.isProximityMessagingEnabled()
}
```


**iOS SDK v10 and v11**


For version 10 or 11 of the SDK for iOS, use this code.

```swift
MarketingCloudSdk.requestSdk { mc in
    //Analytics
    mc?.setAnalyticsEnabled(_: Bool)
    mc?.isAnalyticsEnabled()

    mc?.setPiAnalyticsEnabled(_: Bool)
    mc?.isPiAnalyticsEnabled()

    //Messaging
    mc?.setLocationEnabled(_: Bool)
    mc?.isLocationEnabled()

    mc?.setInboxEnabled(_: Bool)
    mc?.isInboxEnabled()
}
```


**Android SDK v8**


For version 8 of the SDK for Android, use this code.

```java
SFMCSdk.requestSdk {
  it.mp { push ->
    // Analytics
    push.analyticsManager.enableAnalytics() // or disableAnalytics()
    push.analyticsManager.areAnalyticsEnabled()

    push.analyticsManager.enablePiAnalytics() // or disablePiAnalytics()
    push.analyticsManager.arePiAnalyticsEnabled()

    // Messaging
    push.inboxMessageManager.enableInbox() // or disableInbox()
    push.inboxMessageManager.isInboxEnabled()

    push.regionMessageManager.enableGeofenceMessaging() // or disableGeofenceMessaging()
    push.regionMessageManager.isGeofenceMessagingEnabled()

    push.regionMessageManager.enableProximityMessaging() // or disableProximityMessaging()
    push.regionMessageManager.isProximityMessagingEnabled()
  }
}
```


**iOS SDK v8**


For version 8 of the SDK for iOS, use this code.

```swift
SFMCSdk.requestPushSdk { mp in
    //Analytics
    mp.setAnalyticsEnabled(_: Bool)
    mp.isAnalyticsEnabled()

    mp.setPIAnalyticsEnabled(_: Bool)
    mp.isPiAnalyticsEnabled()

    //Messaging
    mp.setLocationEnabled(_: Bool)
    isLocationEnabled()

    mp.setInboxEnabled(_: Bool)
    mp.isInboxEnabled()
}
```



## Analytics Runtime Toggle Considerations

When you use the runtime toggle to turn off analytics, the SDK removes all non-billable analytics and stops recording new non-billable analytics.

_Non-billable analytics_ include data used in reports that help you track messaging effectiveness, such as open rates for push notifications and inbox messages.

_Billable analytics_ tell Marketing Cloud Engagement about billable actions without collecting user-specific information. Even when you turn off analytics, the SDK sends data for billable events only, with no user-related details from the device.

## See Also

- [Analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics/mc_engagement_analytics.md)
- [Inbox Messaging](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages/mc_engagement_inbox_messages.md)
- [Location Messaging](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages/mc_engagement_location_messages.md)
