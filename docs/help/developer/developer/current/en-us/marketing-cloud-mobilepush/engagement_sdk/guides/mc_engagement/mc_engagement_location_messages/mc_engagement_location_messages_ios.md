---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55efeaf7d560ab500ee6ff8128020860ec6e033233ce325066a9cdeff1508ea4
title: Implement Location Messaging on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_location_messages/mc_engagement_location_messages_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25dc5899176299cd707d2e5da85bc4072595a320d7d432f6440e3ff98e2173f7
products:
  - Marketing Cloud Engagement
---
# Implement Location Messaging on iOS

The Salesforce Engagement SDK for iOS uses location capabilities of your customer's device to trigger location-based notifications. The SDK caches geofence messages and displays them on devices when users cross a geofence boundary. Enable location features, configure beacon support, and segment location messages to deliver targeted, location-aware experiences for your app users.

To successfully use this functionality, your Marketing Cloud Engagement admin must enable your account with access to MobilePush and Location Services.

Starting with iOS 14, users have the option to use approximate instead of precise location. Geofences and beacons aren't triggered for users who provide approximate location permission. See _Apple Developer Documentation_: [Accuracy Authorization](https://developer.apple.com/documentation/corelocation/cllocationmanager/3600215-accuracyauthorization).

Location messaging and beacon support in iOS versions 14 and later require precise location authorization. The SDK sends only precise location updates to Marketing Cloud Engagement, and ignores approximate location data.

When you enable location services in the SDK configuration, you can use location messaging by calling a single method. You can enable location in your SDK configuration using the `setLocationEnabled` method of the [MarketingCloudSdkConfigBuilder](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/marketingcloudsdkconfigbuilder.html) class.

Apple requires that you add these keys to your `Info.plist` file to enable location services.

- `NSLocationAlwaysUsageDescription`
- `NSLocationAlwaysAndWhenInUseUsageDescription`
- `NSLocationWhenInUseUsageDescription`

For more information, see [Choosing the Location Services Authorization to Request](https://developer.apple.com/documentation/corelocation/choosing_the_authorization_level_for_location_services) on Apple's Developer Documentation site.

![A list of properties for the Info.plist file, showing the location-related properties enabled](https://developer.salesforce.com/media/location-messaging/location.png)

**important:** The SDK requires **Always** permissions for full geofence and beacon functionality. An application doesn't receive location messages if an app user selects **When-in-use authorization**.

When your application is ready to enable location features, including geofence and beacon messaging, call the SDK's `startWatchingLocation` method to start watching location.


**SDK v10+**


```
MarketingCloudSdk.requestSdk { mc in
    mc?.startWatchingLocation()
}
```


**SDK v8 or 9**


```
SFMCSdk.requestPushSdk { mp in
    mp.startWatchingLocation()
}
```


**SDK v7**


```
MarketingCloudSDK.sharedInstance().sfmc_startWatchingLocation()
```



The `MarketingCloudSDK+Location.h` header file details additional methods to get information about location and control the frameworks behavior.

**important:** The SDK suppresses geofence messages with no content. If you include AMPscript or a merge field in your message that returns an empty string, your app doesn't display that message to the user.

## Enable Beacon Support

[Enable beacon support](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_ios_beacon_enable.md) to range for beacons in the background and access the device's last known location. Configure your app's Info.plist to ensure beacon functionality works when your app is in the background or suspended.

## Enable Background Location Updates

[Enable background location updates](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_ios_background_enable.md) to allow the app to periodically download new regions and messages. This feature is useful for users who spend extended time within a single 5-kilometer radius, ensuring they receive updated geofence and beacon messages.

## Segment Location Messages

[Segment location messages](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_ios_segment.md) to deliver messages to a subset of your audience based on custom criteria. Implement the location delegate to evaluate whether to show a message based on user attributes, app state, or message custom keys.
