---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b3f3b45dfa7b1f5dd8b688842d810713c0fce20244c606f064eaaf1c762a63d
title: Upgrade iOS to SDK Version 8
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v8.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v8.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dda504c7f7a5b5a952487190ee1a8f0df9910b86f3bc5e8dd8298059151bb52e
products:
  - Marketing Cloud Engagement
---
# Upgrade iOS to SDK Version 8

The MobilePush SDK version 8.x update sets a more modern architectural foundation to enable a variety of improvements and all new features for future versions. The updated MobilePush SDK is designed with existing MobilePush customers in mind so that the upgrade path is light and straightforward.

To migrate to MobilePush SDK version 8 or later, follow these steps.

- [Add the New iOS SDK Build](#add-the-new-ios-sdk-build)
- [Initialize the SDK](#initialize-the-sdk)
- [Update Identity Functions](#update-identity-functions)
- [Update Remaining Functions](#update-remaining-functions)
- [Capture Notifications On Launch (Only for 8.0.x)](#capture-notifications-on-launch-only-for-80x)

## Add the New iOS SDK Build

1. Remove the existing CocoaPods dependency before adding `MarketingCloudSDK` from Swift Package Manager (MobilePush).
2. Add the [MobilePush dependency](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS) (tag `8.x`) to your application target.

If you use version 8.0.13 or earlier of the SDK, add the [`SFMCSDK`](https://github.com/salesforce-marketingcloud/sfmc-sdk-ios) (tag `1.x`) and [MobilePush](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS) (tag `8.x`) dependencies to your application target.

Manually pull the `Resources/MarketingCloudSDK.bundle` from the `sources` folder in the `MarketingCloudSDK` Swift module and add it as a resource within **Copy Bundle Resources** in the build phase configuration. If you don't complete this step, you'll encounter this error: `Thread 1: Cannot create an NSPersistentStoreCoordinator with a nil model`.

## Initialize the SDK

You must replace your existing initialization function to reference the new SDK. After you’ve fetched the updated SDK version in your project, the functions that must be modified are highlighted in your codebase.

1. Update the configuration builder function as shown in this example.
2. Ensure that the SDK has initialized correctly by using a check on the status of initialization or by using the completion handler, as shown in this example.

   ```swift
   // Old

   let builder = MarketingCloudSDKConfigBuilder()
               .sfmc_setApplicationId(appID)
               .sfmc_setAccessToken(accessToken)
               .sfmc_setMarketingCloudServerUrl(appEndpoint)
               .sfmc_build()!

   var success = false

   do {
       try MarketingCloudSDK.sharedInstance().sfmc_configure(with:builder)
       success = true
   } catch let error as NSError {
       // error logic
   }

   if success == true {
       //function logic
   }

   // New

   // With manual check on the module initialization success
   let configuration = PushConfigBuilder(appId: PUSH_APP_ID)
       .setAccessToken(PUSH_ACCESS_TOKEN)
       .setMarketingCloudServerUrl(URL(string: PUSH_TSE)!)
       .build()

   SFMCSdk.initializeSdk(ConfigBuilder().setPush(config: configuration).build())

   if SFMCSdk.mp.getStatus() == .operational {
       //function logic
   }

   // Or with using the completion handler
   let configuration = PushConfigBuilder(appId: PUSH_APP_ID)
       .setAccessToken(PUSH_ACCESS_TOKEN)
       .setMarketingCloudServerUrl(URL(string: PUSH_TSE)!)
       .build()

   SFMCSdk.initializeSdk(ConfigBuilder()
       .setPush(
             config: configuration,
             onCompletion: {result in print("TODO, Module initialization result is: \(result.rawValue)")}
       ).build())
   ```

## Update Identity Functions

1. Set the identity or ID of a known user: Replace your current identity tracking function `setContactKey` with the updated function `setProfileID`.
2. Set the Attributes of a user: Replace your existing identity tracking function `setAttribute` with the updated function `setProfileAttributes`.

   ```swift
   // Old
   MarketingCloudSDK.sharedInstance().sfmc_setContactKey("john.smith")

   // New
   SFMCSdk.identity.setProfileId("john.smith")
   ```

## Update Remaining Functions

Align your existing functions with updated functions provided by the new SDK. All existing functions that need changes are marked as `deprecated` in your codebase.

## Capture Notifications On Launch (Only for 8.0.x)

**note:** If you’re using version 8.1.x of the SDK, you don’t need to perform this step. Using the new `requestPushSdk` API enables the SDK to automatically capture notifications for you, regardless of the application’s state and the SDK initialization status. For a complete implementation example, see the [iOS LearningApp](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS/blob/spm/examples/LearningApp/LearningApp/AppDelegate.swift#L251-L253).

To ensure push notifications are processed accurately when your application isn’t actively running, capture them during application launch and store them in memory until the SDK initializes fully. Failing to do so prevents the SDK from processing incoming push notifications. After the SDK is operational, the notification is set to the SDK using `setNotificationUserInfo` API, as shown in this example.

```swift
// Add a member variable in the AppDelegate class
@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

   // ...

   // Notification to capture
   var notificationUserInfo:[AnyHashable:Any]?

// -----------------------------

func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {

 // Extract the notification from launchOptions
 if let options = launchOptions, let notification = options[UIApplication.LaunchOptionsKey.remoteNotification] as? [AnyHashable: Any] {
   self.notificationUserInfo = notification
 }
 // ...

 let completionHandler: (OperationResult) -> () = { result in
   if result == .success {
     // Method to call when the SDK is ready
     self.setupMobilePush()
   }
 }

 // Initialize the SDK
 SFMCSdk.initializeSdk(
   ConfigBuilder().setPush(
       config: mobilePushConfiguration,
       onCompletion: completionHandler
   ).build()
 )

 // ...
}

// -----------------------------

func setupMobilePush() {
 // ...

 // Provide the notification object to SDK when the SDK is ready.
 DispatchQueue.main.async {
   if let userInfo = self.notificationUserInfo {
     SFMCSdk.mp.setNotificationUserInfo(userInfo)
   } else {
     debugPrint("No notification UserInfo: - either it should be a direct launch or Notification userInfo is not available when launched from notification")
   }
 }
}
}
```

For a complete implementation example, see the [iOS LearningApp](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS/blob/29240f99e5fab3e7e674a847c48253ade82b140a/examples/LearningApp/LearningApp/AppDelegate.swift#L186L191).
