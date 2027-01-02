---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd888c61a93fc11fe4731c13d0668ca43cc8828222e124f51ef74305f9cc1e95
title: Add Beacons
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_location_messages/mc_engagement_location_messages_android_beacon_add.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_android_beacon_add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc21a8a77d7f8c2407f1c7d17288d25675ccc837e06423b7619fb25fac8ce0df
products:
  - Marketing Cloud Engagement
---
# Add Beacons

Use the Salesforce Engagement SDK to trigger proximity-based notifications when users come near Bluetooth beacons. Follow these steps to add beacon support to your Android app.

1. Add `AltBeacon` and `Google Play Service Location` dependencies to your build.

   ```
   dependencies {
     implementation 'com.google.android.gms:play-services-location:{currentLocationVersion}'
     implementation 'org.altbeacon:android-beacon-library:{currentBeaconVersion}'
   }
   ```

   **important:** To ensure compatibility with the current SDK, replace `{currentBeaconVersion}` with `2.20-beta1` and `{currentLocationVersion}` with `21.0.1`. These versions have been tested with the latest SDK version. Other versions of these dependencies aren't guaranteed to be compatible, which can lead to unexpected behavior.

2. Add these permissions to your application's `AndroidManifest.xml`.

   ```xml
   <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
   <!-- ACCESS_BACKGROUND_LOCATION is required for Proximity messaging feature on Q & above devices. -->
   <uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />

   <!-- Boot complete is needed so that the SDK can reregister Beacons after a reboot -->
   <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />

   <!-- BLUETOOTH_SCAN is needed so that the SDK can scan for nearby Beacons on S devices -->
   <uses-permission android:name="android.permission.BLUETOOTH_SCAN"/>
   ```

3. Enable beacon messaging during SDK initialization with the configuration shown in these examples.


**SDK v10+**


   For SDK version 10 or higher, use this example.

   ```java
   SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
     engagementModuleConfig = MarketingCloudConfig.builder().apply {
       // Other configuration values
       setProximityNotificationOptions(
         // Required config to show foreground notification
         ProximityNotificationCustomizationOptions.create(R.mipmap.ic_notification_foreground)
       )
       setProximityEnabled(true) // Enable Beacon messaging, default = false
     }.build(applicationContext)
   }) {
     // Handle initialization status
   }
   ```


**SDK v8**


   For SDK version 8, use this example.

   ```java
   SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
     pushModuleConfig = MarketingCloudConfig.builder().apply {
       // Other configuration values
       setProximityEnabled(true) // Enable Beacon messaging, default = false
     }.build(applicationContext)
   }) {
     // Handle initialization status
   }
   ```


**SDK v7**


   For SDK version 7, use this example.

   ```java
   MarketingCloudSdk.init(applicationContext as Application, with(MarketingCloudConfig.builder()) {
     // Other configuration values
     setProximityEnabled(true) // Enable Beacon messaging, default = false
     build(applicationContext)
   }) {
     // Handle initialization status
   }
   ```



   **important:** To troubleshoot information related to beacon messaging, examine the [`InitializationStatus`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-initialization-status/index.html) returned during the SDK's initialization call. For more information about troubleshooting the SDK, see [Troubleshoot Initialization Errors](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_troubleshooting/mc_engagement_troubleshooting_android.md).

4. To enable proximity messaging, request the required location permissions from your users at runtime. For users on devices that run [Android 10](https://developer.android.com/about/versions/10/privacy/changes#app-access-device-location) and later, request both the [ACCESS_FINE_LOCATION](https://developer.android.com/reference/android/Manifest.permission#ACCESS_FINE_LOCATION) and [ACCESS_BACKGROUND_LOCATION](https://developer.android.com/reference/android/Manifest.permission#ACCESS_BACKGROUND_LOCATION) permissions. For users with devices that run earlier versions of Android, request only the `ACCESS_FINE_LOCATION` permission.

5. To enable proximity messaging, request the required location permissions from your users at runtime. For users on devices running Android 11 and later, add request for [BLUETOOTH_CONNECT](https://developer.android.com/reference/android/Manifest.permission#BLUETOOTH_CONNECT). For users on devices running Android 12 and later, also request for [BLUETOOTH_SCAN](https://developer.android.com/reference/android/Manifest.permission#BLUETOOTH_SCAN) permission. For users on devices that run [Android 14](https://developer.android.com/about/versions/14/changes/fgs-types-required) and later, also request for [FOREGROUND_SERVICE](https://developer.android.com/reference/android/Manifest.permission#FOREGROUND_SERVICE).

**note:** For information on requesting runtime permissions, see [Request runtime permissions](https://developer.android.com/training/permissions/requesting.html). For more information on requesting location updates, see [Request location updates](https://developer.android.com/preview/privacy/device-location).

6. After all the permissions are granted, enable beacon messaging by calling [enableProximityMessaging()](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages/-region-message-manager/enable-proximity-messaging.html) at runtime. Alternatively, call [disableProximityMessaging()](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages/-region-message-manager/disable-proximity-messaging.html) to disable beacon messaging.


**SDK v10+**


For SDK version 10 or higher, use this example.

```java
MarketingCloudSdk.requestSdk {
  it.regionMessageManager.enableProximityMessaging()

  // Disable beacon messaging
  // it.regionMessageManager.disableProximityMessaging()
}
```


**SDK v8**


For SDK version 8, use this example.

```java
SFMCSdk.requestSdk { sdk ->
 sdk.mp {
   it.regionMessageManager.enableProximityMessaging()

   // Disable beacon messaging
   // it.regionMessageManager.disableProximityMessaging()
 }
}
```


**SDK v7**


For SDK version 7, use this example.

```java
MarketingCloudSdk.requestSdk { sdk ->
  sdk.regionMessageManager.enableProximityMessaging()

  // Disable beacon messaging
  // sdk.regionMessageManager.disableProximityMessaging()
}
```



**important:** The SDK suppresses beacon messages that don't contain any content. If you include AMPscript or a merge field in your message that returns an empty string, your app doesn't display that message to the user.

For information about how beacons behave in different situations, see _Salesforce Help_: [MobilePush Beacon Scenarios](https://help.salesforce.com/articleView?id=mktg.mc_mp_beacon_behavior.htm).
