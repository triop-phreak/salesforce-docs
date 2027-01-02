---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f297fe9ffc637e431add86768311fb9e83eb2b5bd75adc16acaeeb9501d8c97f
title: Integrate the Cordova Plugin with Capacitor or Ionic Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_development_frameworks/mc_engagement_development_frameworks_ionic_capacitor.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_ionic_capacitor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06ceaaa53e7df2f4bf58085588b5318123f7dc1c801713b9fd474abe7a454d63
products:
  - Marketing Cloud Engagement
---
# Integrate the Cordova Plugin with Capacitor or Ionic Apps

Use the Cordova Plugin to integrate the Engagement SDK into Ionic and Capacitor applications. For detailed installation and setup instructions, see [Marketing Cloud Cordova Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_cordova.md).

## Modify Configurations

To integrate Capacitor or Ionic apps with the SDK, configure the Cordova plugin by modifying your application’s configuration file.

### Ionic Configuration

For Ionic apps, modify the `capacitor.config.ts` file and add preferences under `cordova`, as shown in this example.

```typescript
const config: CapacitorConfig = {
  appId: "io.ionic.starter", // The ID of your app
  appName: "ionicapp", // The name of your app
  webDir: "build",
  bundledWebRuntime: false,
  cordova: {
    preferences: {
      // Marketing Cloud Engagement configuration
      "com.salesforce.marketingcloud.app_id": "{Engagement application id}",
      "com.salesforce.marketingcloud.access_token": "{Engagement access token}",
      "com.salesforce.marketingcloud.tenant_specific_endpoint":
        "{URL retrieved from Engagement administration page}",
      "com.salesforce.marketingcloud.analytics": "{true|false}",
      "salesforce.marketingcloud.delay_registration_until_contact_key_is_set": "{true|false}",
      "com.salesforce.marketingcloud.notification_small_icon": "ic_launcher_foreground",
    },
  },
};
```

### Capacitor Configuration

For Capacitor apps, modify the `capacitor.config.json` file and add preferences under `cordova`, as shown in this example.

```json
{
  "appId": "com.example.app", // The ID of your app
  "appName": "testSFMC", // The name of your app
  "bundledWebRuntime": false,
  "webDir": "dist",
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 0
    }
  },
  "cordova": {
    "preferences": {
      // Marketing Cloud Engagement configuration
      "com.salesforce.marketingcloud.app_id": "{App ID}",
      "com.salesforce.marketingcloud.access_token": "{Access token}",
      "com.salesforce.marketingcloud.tenant_specific_endpoint": "{Tenant-specific endpoint URL}",
      "com.salesforce.marketingcloud.analytics": "{true|false}",
      "salesforce.marketingcloud.delay_registration_until_contact_key_is_set": "{true|false}",
      "com.salesforce.marketingcloud.notification_small_icon": "ic_launcher_foreground"
    }
  }
}
```

**important:** Complete these steps each time you add the platform to your Capacitor app.

## Android Setup

Copy the `google-services.json` file into the `YOUR_APP/android/app/` directory.

## iOS Setup

1. Enable push notifications in the **Capabilities** settings for your target in Xcode by clicking **+ Capability** and then selecting **Push Notifications**.

   ![Enabling Push on iOS Apps](https://developer.salesforce.com/media/overview/enable-push-ios-apps.png)

2. Enable iOS push notifications by adding this code to `AppDelegate`.

   ```swift
   // SDK imports
   // The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
   // separately or list it in your podfile.
   import SFMCSDK
   import MarketingCloudSDK
   ```

   **note:** The SFMCSDK module is included in the dependency packages for the SDK. Don't install it separately or list it in your podfile.

   Also add this code to the end of the `AppDelegate.swift` file.

   ```swift
   //SFMCSDK PushNotification
   extension AppDelegate {
       // REQUIRED IMPLEMENTATION
       func application(
           _ application: UIApplication,
           didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data
       ) {
           SFMCSdk.mp.setDeviceToken(deviceToken)
       }

       // REQUIRED IMPLEMENTATION
       func application(
           _ application: UIApplication,
           didFailToRegisterForRemoteNotificationsWithError error: Error
       ) {
           print(error)
       }

       // REQUIRED IMPLEMENTATION
       /** This delegate method offers an opportunity for applications with the
           "remote-notification" background mode to fetch appropriate new data in response to an
           incoming remote notification. You should call the fetchCompletionHandler as soon as
           you’re finished performing that operation, so the system can accurately estimate its
           power and data cost.
           This method is invoked even if the application was launched or resumed because of the
           remote notification. The respective delegate methods will be invoked first. Note that
           this behavior is in contrast to application:didReceiveRemoteNotification:, which is not
           called in those cases, and which will not be invoked if this method is implemented. **/
       func application(
           _ application: UIApplication,
           didReceiveRemoteNotification userInfo: [AnyHashable: Any],
           fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void
       ) {
           SFMCSdk.mp.setNotificationUserInfo(userInfo)
           completionHandler(.newData)
       }
   }
   ```

## Usage with TypeScript

If you use TypeScript with your app, declare the plugin before you call the APIs, as shown in this example.

```typescript
//Declare the plugin (for typescript)
declare let MCCordovaPlugin: any;
declare let SFMCEvent: any;

//Call plugin APIs
MCCordovaPlugin.enableLogging();
MCCordovaPlugin.enablePush();
//Other APIs...
```

## See Also

- [Cordova Plugin API Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_cordova_ref.md)
