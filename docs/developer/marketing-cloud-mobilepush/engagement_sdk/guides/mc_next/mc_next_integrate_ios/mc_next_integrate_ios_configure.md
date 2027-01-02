---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68b2dcd9e23f6e504c8c5f370087e5ec73fa3b78f10cede4ad52157ca6252946
title: Configure the SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_ios/mc_next_integrate_ios_configure.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_configure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94efd24fef70e8b55aaa6ac7d4960f70cedff57a8d426059c6226986c753d7d0
products:
  - Marketing Cloud Engagement
---
# Configure the SDK

The configuration example in this section uses the MarketingCloudSDK `ConfigBuilder` configuration method. This method is the most flexible way to use the Mobile App Messaging SDK.

All method names contain the prefix `sfmc_`. Using this prefix helps avoid namespace collisions between the external libraries it uses. For more information, see _Apple Developer Documentation_: [Customizing Existing Classes](https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/CustomizingExistingClasses/CustomizingExistingClasses.html).

Configure the SDK in your application using `mamAppID`, `mamAccessToken`, `mamServerURL`, and `mamTenantId`.

**important:** This example imports the `SFMCSDK` module, which is included automatically with the dependencies for the SDK. Never install this dependency manually (such as by using CocoaPods).

```swift
import MobileAppMessagingSDK
// The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
// separately or list it in your podfile.
import SFMCSDK

class AppDelegate: UIResponder, UIApplicationDelegate {

  var window: UIWindow?

  // MobileAppMessaging Configuration
  let mamAppID = YOUR_APP_ID
  let mamAccessToken = YOUR_ACCESS_TOKEN
  let mamServerURL = YOUR_SERVER_URL
  let mamTenantId = YOUR_TENANT_ID
  let mamAnalyticsEnabled = true

  // MobilePush SDK: REQUIRED IMPLEMENTATION
  @discardableResult

  func configureSdk() -> Bool {

    // Enable logging for debugging early on. Debug level is not recommended for production apps, as significant data
    // about the SDK will be logged to the console.

    #if DEBUG
      SFMCSdk.setLogger(logLevel: .debug)
    #endif

    // Use the `MobileAppMessagingConfigBuilder` to configure the Mobile App Messaging SDK. This gives you the maximum flexibility in SDK configuration.
    // The builder lets you configure the module parameters at runtime.

    let mamConfiguration = MobileAppMessagingConfigBuilder(appId: mamAppID)
      .setAccessToken(mamAccessToken)
      .setMAMUrl(URL(string: mamServerURL)!)
      .setTenantId(mamTenantId)
      .setAnalyticsEnabled(mamAnalyticsEnabled)
      .build()

    // Set the completion handler to take action when all modules initialization is completed.
    // Seting the completion handler is optional.

    let completionHandler: ((_ status: [ModuleInitStatus]) -> Void) = { [weak self] status in
      DispatchQueue.main.async {
        self?.handleSDKInitializationCompletion(status: status)
      }
    }

    SFMCSdk.initializeSdk(
      ConfigBuilder().setMAM(config: mamConfiguration).build(), completion: completionHandler)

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
        case .mobileAppMessaging:
          // Handle successful initialization for Mobile App Messaging module
        default:
          break
        }
      } else if moduleStatus.initStatus == .error {
        allSuccessful = false
        // module failed to initialize, check logs for more details
      } else if moduleStatus.initStatus == .cancelled {
        allSuccessful = false
        // module initialization was cancelled (for example, if re-configuration
        // was triggered before init completed)
      } else if moduleStatus.initStatus == .timeout {
        allSuccessful = false
        // module failed to initialize due to timeout, check logs for more details
      }
    }
    if allSuccessful {
      print("SDK initialization completed successfully")
    } else {
      print("SDK initialization completed with errors - check logs above")
    }
  }

  // MobilePush SDK: REQUIRED IMPLEMENTATION
  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
  ) -> Bool {
    self.configureSdk()
    return true
  }

  // MobilePush SDK: OPTIONAL IMPLEMENTATION (if using Data Protection)
  func applicationProtectedDataDidBecomeAvailable(_ application: UIApplication) {
    self.configureSdk()
  }
}
```

iOS Data Protection affects the SDK as described in this table.

| iOS Data Protection Level                | SDK Behavior                                                   |
| ---------------------------------------- | -------------------------------------------------------------- |
| No protection                            | SDK works in the foreground and background.                    |
| Complete until first user authentication | SDK works in the foreground and background after first unlock. |
| Complete unless open                     | SDK works in the foreground and background after first unlock. |
| Complete                                 | SDK works only in the foreground after the device is unlocked. |
