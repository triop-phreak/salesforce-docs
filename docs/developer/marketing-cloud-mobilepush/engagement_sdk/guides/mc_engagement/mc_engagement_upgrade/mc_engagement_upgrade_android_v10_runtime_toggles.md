---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25233a240d254ea109517b1e9bc9db5aef95fec8f0908640f24a467cfe3f623f
title: Set Runtime Toggles in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_runtime_toggles.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_runtime_toggles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8e682aa311dd9b924259322b4c6b7913f3f024882cd5a444255d186f97a838b
products:
  - Marketing Cloud Engagement
---
# Set Runtime Toggles in Android Apps That Use SDK Version 10

The process of modifying runtime toggles has changed in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md) -->. Then, use this code example to update the runtime toggles code in your app.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->

  /*************/
  /* Analytics */
  /*************/

  // Enable analytics
  engagementSdk.analyticsManager.enableAnalytics()

  // Disable analytics
  engagementSdk.analyticsManager.disableAnalytics()

  // Check if analytics is enabled
  engagementSdk.analyticsManager.areAnalyticsEnabled()

  /*************************************/
  /* Predictive Intelligence Analytics */
  /*************************************/

  // Enable predictive intelligence analytics
  engagementSdk.analyticsManager.enablePiAnalytics()

  // Disable predictive intelligence analytics
  engagementSdk.analyticsManager.disablePiAnalytics()

  // Check if predictive intelligence analytics is enabled
  engagementSdk.analyticsManager.arePiAnalyticsEnabled()

  /*******************/
  /* Inbox Messaging */
  /*******************/

  // Enable inbox messaging
  engagementSdk.inboxMessageManager.enableInbox()

  // Disable inbox messaging
  engagementSdk.inboxMessageManager.disableInbox()

  // Check if inbox messaging is enabled
  engagementSdk.inboxMessageManager.isInboxEnabled()

  /**********************/
  /* Geofence Messaging */
  /**********************/

  // Enable geofence messaging
  engagementSdk.regionMessageManager.enableGeofenceMessaging()

  // Disable geofence messaging
  engagementSdk.regionMessageManager.disableGeofenceMessaging()

  // Check if geofence messaging is enabled
  engagementSdk.regionMessageManager.isGeofenceMessagingEnabled()

  /**********************/
  /* Proximity Messaging */
  /**********************/

  // Enable proximity messaging
  engagementSdk.regionMessageManager.enableProximityMessaging()

  // Disable proximity messaging
  engagementSdk.regionMessageManager.disableProximityMessaging()

  // Check if proximity messaging is enabled
  engagementSdk.regionMessageManager.isProximityMessagingEnabled()
}
```
