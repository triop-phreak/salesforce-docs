---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a777ab6bcbb81b87ceb36bff671cd8df737c78b27e6d7b31276222520b40cf2
title: Troubleshoot Initialization Errors on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_android_initialization_errors.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android_initialization_errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dc77935c41fabbe7998b06331f506df8af1aa4e1d9522e1132b891d59bcfa1e
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Initialization Errors on Android

The troubleshooting steps for initialization errors vary depending on the version of the Salesforce Engagement SDK you use.

## Version 8 and higher

The [`InitializationStatus`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk/-initialization-status/index.html) is provided via the [`InitializationListener`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk/-initialization-listener/index.html) passed into the call to the SFMCSdk's `configure` method.

## Version 7

The [`InitializationStatus`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/7.4/com.salesforce.marketingcloud/-initialization-status/index.html) is provided via the [`InitializationListener`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/7.4/com.salesforce.marketingcloud/-marketing-cloud-sdk/-initialization-listener/index.html) passed into the call to the SDK's [init](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/7.4/com.salesforce.marketingcloud/-marketing-cloud-sdk/init.html) method. While this class contains extensive information that can help troubleshoot SDK initialization issues, there are only a limited number of things that you can address at runtime.

This section describes the methods from `InitializationStatus` that are useful to check at runtime and how you can recover from them. The `InitializationStatus` is provided via the `InitializationListener` passed into the call to the SFMC SDK's `configure` method.

- `status()`

  - : The [`status()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk/-initialization-status/status.html) method returns the status of the initialization call.

- `locationsError()`

  - : If you've configured the SDK to enable either geofence or proximity messaging, [`locationsError()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-initialization-status/locations-error.html) indicates whether the SDK encountered an issue with the Google Play Service location library. Additionally, you can also use [`playServicesMessage()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-initialization-status/play-services-message.html) and [`playServicesStatus()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-initialization-status/play-services-status.html) to determine the exact action that you must take to resolve this issue. However, the most likely issue is that the device doesn't have a compatible version of Google Play Services installed and you must prompt the user to perform an update.

- `messagingPermissionError()`

  - : [`messagingPermissionError()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-initialization-status/messaging-permission-error.html) indicates that region messaging was unable to be turned on after a restart due to the `android.Manifest.permission.ACCESS_FINE_LOCATION` or `android.Manifest.permission.ACCESS_BACKGROUND_LOCATION` no longer being granted. Enabling [`geofence`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-marketing-cloud-config/geofencing-enabled.html) or [`proximity`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-marketing-cloud-config/proximity-enabled.html) messaging requires you to request the runtime permission for location. Then, after you've called the corresponding messaging enablement method ([`enableGeofenceMessaging`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages/-region-message-manager/enable-geofence-messaging.html) or [`enableProximityMessaging`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages/-region-message-manager/enable-proximity-messaging.html)), the SDK will track this setting and check whether the permission is still granted during each initialization. If the user has revoked the location permission from your application, the SDK disables the previously enabled messaging type and requires you to re-request the permission from the user, and re-enable messaging in the SDK.

## Example InitializationListener Implementation

```
SFMCSdk.configure(context.applicationContext as Application, SFMCSdkModuleConfig.build {
  this.pushModuleConfig = newConfig
}) {
  when(it.status) {
    com.salesforce.marketingcloud.sfmcsdk.InitializationStatus.SUCCESS -> {
      Log.v("MyApp", "SDK init succeeded")
    }
    com.salesforce.marketingcloud.sfmcsdk.InitializationStatus.FAILURE -> {
      Log.e("MyApp", "SDK init failed")
    }
  }
}
```

```
MarketingCloudSdk.init(context, config) { status ->
  when (status.status()) {
    InitializationStatus.Status.COMPLETED_WITH_DEGRADED_FUNCTIONALITY -> {
      if (status.locationsError()) {
        //Handle Google Play Services issues.
        if (GoogleApiAvailability.getInstance().isUserResolvableError(status.playServicesStatus())) {
          // User will likely need to update GooglePlayServices through the Play Store.
          // Call GoogleApiAvailability.getInstance().showErrorDialogFragment(...) from Activity.
        }
      } else if (status.messagingPermissionError()) {
        // User disabled location permission.
        // Re-request permission and if granted enable desired messaging type
      }
    }
    InitializationStatus.Status.SUCCESS -> Log.v("MyApp", "SDK init succeeded")
    InitializationStatus.Status.FAILED -> Log.e(
      "MyApp",
      "The SDK failed to initialize.  Status: $status",
        status.unrecoverableException()
    )
  }
}
```

## See Also

- [Troubleshoot Issues on Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android.md)
