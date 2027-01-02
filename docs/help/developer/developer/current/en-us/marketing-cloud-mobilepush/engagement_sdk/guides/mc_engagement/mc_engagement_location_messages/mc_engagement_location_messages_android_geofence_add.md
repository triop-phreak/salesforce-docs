---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 484bbc2e7ccc449951814b73efd6c614ad0afac9c12d62a4b439f77d502c4b6e
title: Add Geofences
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_location_messages/mc_engagement_location_messages_android_geofence_add.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_android_geofence_add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c279117f3ddaafddd60272158397e7e003cf0e74c377f4af69cb440e14cb740
products:
  - Marketing Cloud Engagement
---
# Add Geofences

Enable geofence messaging to trigger location-based notifications when users cross geofence boundaries. Follow these steps to add geofence support to your Android app.

## Add Dependencies

Add `Google Play Service Location` dependency to your `build.gradle` file.

```
dependencies {
   implementation 'com.google.android.gms:play-services-location:{currentSupportedVersion}'
}
```

**important:** To be compatible with the current version of the SDK, replace `{currentSupportedVersion}` with `21.0.1`. The SDK has been tested using this version of Google Play Services. Compatibility with other versions isn't guaranteed.

## Add Permissions

Add these permissions to your application's `AndroidManifest.xml`.

```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<!-- ACCESS_BACKGROUND_LOCATION is required for geofence messaging feature on devices that run Android 10 or later. -->
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />

<!-- Boot complete is needed so that the SDK can reregister Geofences after a reboot -->
<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
<!-- Devices without GPS will not work with Geofence messaging -->
<uses-feature android:name="android.hardware.location.gps" android:required="false" />
```

## Enable During SDK Initialization

Enable geofence messaging during SDK initialization with the configuration shown in these examples.

<details>
<summary>SDK v10+</summary>

For SDK version 10 or higher, use this example.

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setGeofencingEnabled(true) // Enable Geofence messaging, default = false
  }.build(applicationContext)
}) {
  // Handle initialization status
}
```

</details>

<details>
<summary>SDK v8</summary>

For SDK version 8, use this example.

```java
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  pushModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setGeofencingEnabled(true) // Enable Geofence messaging, default = false
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```

</details>

<details>
<summary>SDK v7</summary>

For SDK version 7, use this example.

```java
MarketingCloudSdk.init(applicationContext as Application, with(MarketingCloudConfig.builder()) {
  // Other configuration values
  setGeofencingEnabled(true) // Enable Geofence messaging, default = false
  build(applicationContext)
}) {
  // TODO Handle initialization status
}
```

</details>

**important:** To troubleshoot information related to geofence messaging, examine the [InitializationStatus](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-initialization-status/index.html) returned during the initialization call for the SDK. See [Troubleshoot Initialization Errors](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_troubleshooting/mc_engagement_troubleshooting_android_initialization_errors.md).

## Request Location Permissions

To enable geofence messaging, request the required location permissions from your users at runtime. For users on devices that run [Android 10](https://developer.android.com/about/versions/10/privacy/changes#app-access-device-location) or later, request both the [`ACCESS_FINE_LOCATION`](https://developer.android.com/reference/android/Manifest.permission#ACCESS_FINE_LOCATION) and [`ACCESS_BACKGROUND_LOCATION`](https://developer.android.com/reference/android/Manifest.permission#ACCESS_BACKGROUND_LOCATION) permissions. For users on devices older than Android 10, you can request only the `ACCESS_FINE_LOCATION` permission.

**note:** For more information on requesting location updates, see [Request location updates](https://developer.android.com/preview/privacy/device-location). For information on requesting runtime permissions, see [Request runtime permissions](https://developer.android.com/training/permissions/requesting.html).

## Enable or Disable at Runtime

After the permission is granted, enable geofence messaging by calling [`enableGeofenceMessaging()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages/-region-message-manager/enable-geofence-messaging.html) at runtime. Alternatively, call [`disableGeofenceMessaging()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages/-region-message-manager/disable-geofence-messaging.html) to disable geofence messaging.

<details>
<summary>SDK v10+</summary>

For SDK version 10 or higher, use this example.

```java
MarketingCloudSdk.requestSdk {
  it.regionMessageManager.enableGeofenceMessaging()

  // Disable geofence messaging
  //it.regionMessageManager.disableGeofenceMessaging()
}
```

</details>

<details>
<summary>SDK v8</summary>

For SDK version 8, use this example.

```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    it.regionMessageManager.enableGeofenceMessaging()

    // Disable geofence messaging
    //it.regionMessageManager.disableGeofenceMessaging()
  }
}
```

</details>

<details>
<summary>SDK v7</summary>

For SDK version 7, use this example.

```java
MarketingCloudSdk.requestSdk { sdk ->
  sdk.regionMessageManager.enableGeofenceMessaging()

  // Disable geofence messaging
  //sdk.regionMessageManager.disableGeofenceMessaging()
}
```

</details>

**important:** The SDK suppresses geofence messages with no content. If you include AMPscript or a merge field in your message that returns an empty string, your app doesn't display that message to the user.
