---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1a234efc45e22c96cd58b3b7b6dd13a721466f08f92b71e426a60a5c2749eee
title: Configure the SDK for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_ios/mc_engagement_integrate_ios_configure.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_configure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 416864ef9ba5085a2634f8d0847630b98b9804750b84936bb27f47bbdcb48181
products:
  - Marketing Cloud Engagement
---
# Configure the SDK for iOS

After you install the SDK dependencies [manually](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_manual.md), with [CocoaPods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_cocoapods.md), or with [Swift Package Manager](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_spm.md), configure the SDK using the `ConfigBuilder` method.

**note:** Earlier versions of the SDK supported JSON file configuration, which is deprecated. If your implementation uses JSON configuration, reconfigure it using the builder method.

Use these code examples to configure the SDK in your app. Make these changes to the examples:

- Add the `Access Token`, `App ID`, `App Endpoint`, and `MID` values that you obtained when you [configured Marketing Cloud Engagement](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_mce_configure.md).
- Enable or disable `analytics`, `location`, or `inbox` based on your app's requirements. In SDK version 12 and later, configure inbox messaging with `InboxFeatureConfigBuilder`.

Also, consider [the ways that iOS Data Protection impact your app](#data-protection-considerations).

**important:** These examples import the `SFMCSDK` module, which is included automatically with the dependencies for the SDK. Never install this dependency manually (such as by using CocoaPods).


**SDK v12**

If your app uses version 12 or later of the SDK, use this code. In version 12, you don't call `setInboxEnabled` on `MarketingCloudSdkConfigBuilder`. Instead, configure inbox messaging with `InboxFeatureConfigBuilder` and pass it to `setInboxFeature`. For an example that also configures the push and in-app messaging feature modules, see [Upgrade iOS to SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_upgrade/mc_engagement_upgrade_ios_v12.md).

```swift
import InboxFeatureSDK
import MarketingCloudSDK
// The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
// separately or list it in your podfile.
import SFMCSDK
import UIKit

@main
class AppDelegate: UIResponder, UIApplicationDelegate {

  var window: UIWindow?

  // Marketing Cloud SDK configuration
  let mcAppID = "<your MC appID here>"
  let mcAccessToken = "<your MC accessToken here>"
  let mcServerURL = "<your mc serverURL here>"
  let mcMid = "<your account MID here>"

  // Define features of Marketing Cloud your app uses
  let mcLocationEnabled = false
  let mcAnalyticsEnabled = true

  // MarketingCloud SDK: REQUIRED IMPLEMENTATION
  @discardableResult

  func configureSdk() -> Bool {

    // Enable logging for debugging. Don't use debug level in production apps because the SDK logs
    // significant data to the console.

    #if DEBUG
      SFMCSdk.setLogger(logLevel: .debug)
    #endif

    // Use the `MarketingCloudSdkConfigBuilder` to configure the MarketingCloud SDK.
    // The builder lets you configure the module parameters at runtime.

    let engagementConfiguration = MarketingCloudSdkConfigBuilder(appId: mcAppID)
      .setAccessToken(mcAccessToken)
      .setMarketingCloudServerUrl(URL(string: mcServerURL)!)
      .setMid(mcMid)
      .setLocationEnabled(mcLocationEnabled)
      .setAnalyticsEnabled(mcAnalyticsEnabled)
      .build()

    // Set the completion handler to take action when module initialization completes.
    // Setting the completion handler is optional.

    let completionHandler: ((_ status: [ModuleInitStatus]) -> Void) = { [weak self] status in
      DispatchQueue.main.async {
        self?.handleSDKInitializationCompletion(status: status)
      }
    }

    // Use the `InboxFeatureConfigBuilder` to configure the Inbox feature module.
    // To leave out inbox messaging, don't call setInboxFeature.

    let inboxFeatureConfiguration = InboxFeatureConfigBuilder()
      .setUnreadMessageBadgeEnabled(true)
      .setMarkMessageReadOnInboxNotificationOpen(true)
      .build()

    SFMCSdk.initializeSdk(
      ConfigBuilder()
        .setEngagement(config: engagementConfiguration)
        .setInboxFeature(config: inboxFeatureConfiguration)
        .build(),
      completion: completionHandler)

    return true
  }

  // MARK: - SDK Initialization Completion Handler

  private func handleSDKInitializationCompletion(status: [ModuleInitStatus]) {
    var allSuccessful = true

    for moduleStatus in status {
      print(
        "Module: \(moduleStatus.moduleName.rawValue), Status: \(moduleStatus.initStatus.rawValue)")

      if moduleStatus.initStatus == .success {
        // Handle successful initialization for each module
        switch moduleStatus.moduleName {
        case .engagement:
          // Handle successful initialization for Marketing Cloud module
        case .inboxFeature:
          // Handle successful initialization for Inbox feature module
        default:
          break
        }
      } else if moduleStatus.initStatus == .error {
        allSuccessful = false
        // Module failed to initialize. Check logs for details.
      } else if moduleStatus.initStatus == .cancelled {
        allSuccessful = false
        // Module initialization was cancelled. For example, reconfiguration was triggered before initialization completed.
      } else if moduleStatus.initStatus == .timeout {
        allSuccessful = false
        // Module failed to initialize due to timeout. Check logs for details.
      }
    }
    if allSuccessful {
      print("SDK initialization completed successfully")
    } else {
      print("SDK initialization completed with errors - check logs above")
    }
  }

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
  ) -> Bool {
    // Override point for customization after application launch.
    self.configureSdk()
    return true
  }

  // Marketing Cloud SDK: OPTIONAL IMPLEMENTATION (if using Data Protection)
  func applicationProtectedDataDidBecomeAvailable(_ application: UIApplication) {
    self.configureSdk()
  }
}
```


**SDK v10 and 11**

If your app uses version 10 or 11 of the SDK, use this code.

```swift
import MarketingCloudSDK
// The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
// separately or list it in your podfile.
import SFMCSDK
import UIKit

@main
class AppDelegate: UIResponder, UIApplicationDelegate {

  var window: UIWindow?

  // Marketing Cloud SDK configuration
  let mcAppID = "<your MC appID here>"
  let mcAccessToken = "<your MC accessToken here>"
  let mcServerURL = "<your mc serverURL here>"
  let mcMid = "<your account MID here>"

  // Define features of Marketing Cloud your app uses
  let mcInboxEnabled = false
  let mcLocationEnabled = false
  let mcAnalyticsEnabled = true

  // MarketingCloud SDK: REQUIRED IMPLEMENTATION
  @discardableResult

  func configureSdk() -> Bool {

    // Enable logging for debugging. Don't use debug level in production apps because the SDK logs
    // significant data to the console.

    #if DEBUG
      SFMCSdk.setLogger(logLevel: .debug)
    #endif

    // Use the `MarketingCloudSdkConfigBuilder` to configure the MarketingCloud SDK.
    // The builder lets you configure the module parameters at runtime.

    let engagementConfiguration = MarketingCloudSdkConfigBuilder(appId: mcAppID)
      .setAccessToken(mcAccessToken)
      .setMarketingCloudServerUrl(URL(string: mcServerURL)!)
      .setMid(mcMid)
      .setInboxEnabled(mcInboxEnabled)
      .setLocationEnabled(mcLocationEnabled)
      .setAnalyticsEnabled(mcAnalyticsEnabled)
      .build()

    // Set the completion handler to take action when module initialization completes.
    // Setting the completion handler is optional.

    let completionHandler: ((_ status: [ModuleInitStatus]) -> Void) = { [weak self] status in
      DispatchQueue.main.async {
        self?.handleSDKInitializationCompletion(status: status)
      }
    }

    SFMCSdk.initializeSdk(
      ConfigBuilder().setEngagement(config: engagementConfiguration).build(),
      completion: completionHandler)

    return true
  }

  // MARK: - SDK Initialization Completion Handler

  private func handleSDKInitializationCompletion(status: [ModuleInitStatus]) {
    var allSuccessful = true

    for moduleStatus in status {
      print(
        "Module: \(moduleStatus.moduleName.rawValue), Status: \(moduleStatus.initStatus.rawValue)")

      if moduleStatus.initStatus == .success {
        // Handle successful initialization for each module
        switch moduleStatus.moduleName {
        case .engagement:
          // Handle successful initialization for Marketing Cloud module
        default:
          break
        }
      } else if moduleStatus.initStatus == .error {
        allSuccessful = false
        // Module failed to initialize. Check logs for details.
      } else if moduleStatus.initStatus == .cancelled {
        allSuccessful = false
        // Module initialization was cancelled. For example, reconfiguration was triggered before initialization completed.
      } else if moduleStatus.initStatus == .timeout {
        allSuccessful = false
        // Module failed to initialize due to timeout. Check logs for details.
      }
    }
    if allSuccessful {
      print("SDK initialization completed successfully")
    } else {
      print("SDK initialization completed with errors - check logs above")
    }
  }

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
  ) -> Bool {
    // Override point for customization after application launch.
    self.configureSdk()
    return true
  }

  // Marketing Cloud SDK: OPTIONAL IMPLEMENTATION (if using Data Protection)
  func applicationProtectedDataDidBecomeAvailable(_ application: UIApplication) {
    self.configureSdk()
  }
}
```


**SDK v8 and 9**

If your app uses version 8 or 9 of the SDK, use this code.

```swift
// The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
// separately or list it in your podfile.
import SFMCSDK
import MarketingCloudSDK

class AppDelegate: UIResponder, UIApplicationDelegate {

  var window: UIWindow?

  // SDK: REQUIRED IMPLEMENTATION

  // The appID, accessToken, and appEndpoint are required configuration values.
  #if DEBUG
    let appId = YOUR_DEV_APP_ID
    let accessToken = YOUR_DEV_ACCESS_TOKEN
    let appEndpoint = YOUR_DEV_APP_ENDPOINT
    let mid = YOUR_DEV_MID
  #else
    let appId = YOUR_PROD_APP_ID
    let accessToken = YOUR_PROD_ACCESS_TOKEN
    let appEndpoint = YOUR_PROD_APP_ENDPOINT
    let mid = YOUR_PROD_MID
  #endif


  // Define the features your app uses
  let inbox = false
  let location = false
  let analytics = true

  // SDK: REQUIRED IMPLEMENTATION
  func configureSDK() {
    // Enable logging for debugging. Don't use debug level in production apps because the SDK logs
    // a large amount of data to the console.
    #if DEBUG
    SFMCSdk.setLogger(logLevel: .debug)
    #endif

    // Use the Config Builder to configure the module parameters at runtime.
    let mobilePushConfiguration = PushConfigBuilder(appId: appId)
      .setAccessToken(accessToken)
      .setMarketingCloudServerUrl(appEndpoint)
      .setMid(mid)
      .setInboxEnabled(inbox)
      .setLocationEnabled(location)
      .setAnalyticsEnabled(analytics)
      .build()

    // Set the completion handler to take action when module initialization completes. The result indicates whether initialization was successful.
    // Setting the completion handler is optional.
    let completionHandler: (OperationResult) -> () = { result in
      if result == .success {
        // Module is fully configured and ready for use
      } else if result == .error {
        // Module failed to initialize. Check logs for details.
      } else if result == .cancelled {
        // Module initialization was cancelled. For example, reconfiguration was triggered before initialization completed.
      } else if result == .timeout {
        // Module failed to initialize due to timeout. Check logs for details.
      }
    }

    // After you create the configuration, initialize the SDK.
    SFMCSdk.initializeSdk(ConfigBuilder().setPush(config: mobilePushConfiguration, onCompletion: completionHandler).build())
  }

  // SDK: REQUIRED IMPLEMENTATION
  func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
    self.configureSDK()

    return true
  }

  // SDK: OPTIONAL IMPLEMENTATION (if using Data Protection)
  func applicationProtectedDataDidBecomeAvailable(_ application: UIApplication) {
    if (SFMCSdk.mp.getStatus() != .operational) {
      self.configureSFMCSdk()
    }
  }
}
```


**SDK v7**

If your app uses version 7 of the SDK, use this code.

```swift
import MarketingCloudSDK

class AppDelegate: UIResponder, UIApplicationDelegate {

  var window: UIWindow?

  // REQUIRED IMPLEMENTATION

  // The appID, accessToken, and appEndpoint are required configuration values.

  // Use the builder method to configure the SDK.
  // The builder lets you configure the SDK parameters at runtime.
  #if DEBUG

  let appID = YOUR_DEV_APP_ID
  let accessToken = YOUR_DEV_ACCESS_TOKEN
  let appEndpoint = YOUR_DEV_APP_ENDPOINT
  let mid = YOUR_DEV_MID
  #else
  let appId = YOUR_PROD_APP_ID
  let accessToken = YOUR_PROD_ACCESS_TOKEN
  let appEndpoint = YOUR_PROD_APP_ENDPOINT
  let mid = YOUR_PROD_MID
  #endif


  // Define the features your app uses
  let inbox = false
  let location = false
  let analytics = true

  // REQUIRED IMPLEMENTATION
  @discardableResult
  func configureMarketingCloudSDK() -> Bool {
    // Use the builder method to configure the SDK.
    // The builder lets you configure the SDK parameters at runtime.
    let builder = MarketingCloudSDKConfigBuilder()
      .sfmc_setApplicationId(appID)
      .sfmc_setAccessToken(accessToken)
      .sfmc_setMarketingCloudServerUrl(appEndpoint)
      .sfmc_setMid(mid)
      .sfmc_setInboxEnabled(inbox as NSNumber)
      .sfmc_setLocationEnabled(location as NSNumber)
      .sfmc_setAnalyticsEnabled(analytics as NSNumber)
      .sfmc_build()!

    var success = false

    // After you create the builder, pass it to the sfmc_configure method.
    do {
      try MarketingCloudSDK.sharedInstance().sfmc_configure(with:builder)
      success = true
    } catch let error as NSError {
      // Configuration errors are returned in the NSError parameter. Use them to determine
      // whether you implemented the SDK correctly.

      let configErrorString = String(format: "MarketingCloudSDK sfmc_configure failed with error = %@", error)
      print(configErrorString)
    }

    if success == true {
      // The SDK is fully configured and ready for use.

      // Enable logging for debugging. Don't use this in production apps because the SDK logs
      // a large amount of data to the console.
      #if DEBUG
      MarketingCloudSDK.sharedInstance().sfmc_setDebugLoggingEnabled(true)
      #endif
    }

    return success
  }

  // REQUIRED IMPLEMENTATION
  func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
    return self.configureMarketingCloudSDK()
  }

  // OPTIONAL IMPLEMENTATION (if using Data Protection)
  func applicationProtectedDataDidBecomeAvailable(_ application: UIApplication) {
    if(MarketingCloudSDK.sharedInstance().sfmc_isReady() == false)
    {
      self.configureMarketingCloudSDK()
    }
  }
}
```



## Data Protection Considerations

iOS Data Protection encrypts files stored on the device and controls when your app can access them based on the lock state of the user’s device. If your app uses Data Protection, you must configure the SDK at the right time to ensure it can access the encrypted data it needs to function. The SDK’s ability to work in the foreground or background depends on the Data Protection level you configure.

iOS Data Protection affects the SDK in these ways.

| iOS Data Protection Level                | SDK Behavior                                                  |
| ---------------------------------------- | ------------------------------------------------------------- |
| No protection                            | SDK works in the foreground and background                    |
| Complete until first user authentication | SDK works in the foreground and background after first unlock |
| Complete unless open                     | SDK works in the foreground and background after first unlock |
| Complete                                 | SDK works only in the foreground after the device is unlocked |

For more information, see [iOS Data Protection](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_data_protection.md).

## See Also

- [iOS Data Protection](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_data_protection.md)
- _SDK Reference_: [InboxFeature](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html)
- _SDK Reference_: [SDK for iOS, Version 11](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/ios-sdk-v11_index.html)
- _Apple Developer Documentation_: [Customizing Existing Classes](https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/CustomizingExistingClasses/CustomizingExistingClasses.html)
