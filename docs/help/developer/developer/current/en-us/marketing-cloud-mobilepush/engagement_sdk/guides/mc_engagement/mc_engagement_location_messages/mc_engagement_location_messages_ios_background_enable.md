---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 026aceca4a7ae5717e4a2576241c77166586761e8b150b30188a4dbe825d2979
title: Enable Background Location Updates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_location_messages/mc_engagement_location_messages_ios_background_enable.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_ios_background_enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59fd1c6fb0f31bbf4a39c4488513bc9f78c0b26d76997fbefd3538ea9e048d69
products:
  - Marketing Cloud Engagement
---
# Enable Background Location Updates

Normally, the app downloads new regions and messages as the device moves more than 5 kilometers from the last location and download of this data. However, if your app serves users who spend much time within a single 5-kilometer radius, consider adding the ability to do a background refresh of regions and messages. Apple controls when this background refresh takes place. However, Apple also allows the SDK to download new regions and messages for those times your user spends a considerable amount of time in a single 5-kilometer region.

In your `Info.plist`, implement this key to enable this function. To refresh geofences and beacons, the SDK requires the app to implement the **App downloads content from the network** mode. This mode gives the app permission to periodically download new regions and messages.

In your `Info.plist`, add keys under `UIBackgroundModes`:

```xml
<array>
  <!-- Perform periodic background app refreshes. -->
  <!-- The **App downloads content from the network** mode is required. -->
	<string>fetch</string>

  <!-- Enable location in the SDK and allow ranging for beacons in the background. -->
  <!-- The **App registers for location updates** mode is required. -->
	<string>location</string>
	<string>remote-notification</string>
</array>
```

In your application delegate method `-application:didFinishLaunchingWithOptions:`, implement this code:

```swift
func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplicationLaunchOptionsKey : Any]? = nil) -> Bool {
    ...
    if UIApplication.shared.backgroundRefreshStatus == .available {
        // setting this will enable iOS to call the app delegate method performFetchWithCompletionHandler periodically. The implementation of that method (see below)
        // will call the MarketingCloudSDK at most once per day to update location and proximity messages in the background - if those services have been enabled.
        // Only call this method if you have enabled location in your MarketingCloudConfiguration.json file
        // Note that you will require "App downloads content from the network" in your plist for this background app refresh to work
        UIApplication.shared.setMinimumBackgroundFetchInterval(UIApplication.backgroundFetchIntervalMinimum)
    }
}
```

Finally, implement the handler for this functionality in your application delegate class.


**SDK v10+**


For SDK v10 and later, use this code.

```swift
MarketingCloudSdk.requestSdk { mc in
  let location = mc?.lastKnownLocation()
}
```


**SDK v8**


For SDK v8, use this code.

```swift
SFMCSdk.requestPushSdk { mp in
   let location = mp.lastKnownLocation()
}
```


**SDK v7**


For SDK v7, use this code.

```swift
// iOS calls this method to tell the MarketingCloudSDK to update location and
// proximity messages. This method is only called if
// [UIApplication sharedApplication] setMinimumBackgroundFetchInterval: is set
// to a value other than UIApplicationBackgroundFetchIntervalNever and
// Background App Refresh is enabled.
func application(
  _ application: UIApplication,
  performFetchWithCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void
) {
  MarketingCloudSDK.sharedInstance().sfmc_refresh(
    fetchCompletionHandler: completionHandler
  )
}
```



See `MarketingCloudSDK+Base.h` for more information about this method.
