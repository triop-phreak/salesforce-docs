---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a143e34c2167fe1542c3b04a1e4601713c68fa7a634b90b343b966ae683c51b
title: Upgrade iOS to SDK Version 12
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v12.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v12.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f2eb9b730aa44bcafba46c6f0e79025c7faab3c6d858645fcf30f06bf62941f
products:
  - Marketing Cloud Engagement
---
# Upgrade iOS to SDK Version 12

Upgrading to version 12 is a sequential process. To ensure a successful integration, you must first complete the [version 11 migration](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v11.md) before you apply the final version 12 updates.

**note:** In version 12, Inbox messaging is in a separate Inbox feature module. To use Inbox messaging, add the `InboxFeatureSDK` dependency to your project. See [Implement the SDK with Swift Package Manager](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_spm.md), [Implement the SDK with CocoaPods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_cocoapods.md), or [Implement the SDK Manually](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_manual.md).

The process for migrating your iOS apps to version 12 of the SDK depends on which features you use. To start, update the initialization code in your app to use version 12 of the SDK, as shown in this code example. In version 12, you no longer call `setInboxEnabled` on `MarketingCloudSdkConfigBuilder`. Instead, configure Inbox with `InboxFeatureConfigBuilder` and pass it to `setInboxFeature`.

```swift
// Marketing Cloud SDK Configuration
let mcAppID = "<your MC appID here>"
let mcAccessToken = "<your MC accessToken here>"
let mcServerURL = "<your mc serverURL here>"
let mcMid = "<your account MID here>"

// Define features of Marketing Cloud your app will use.
let mcLocationEnabled = false
let mcAnalyticsEnabled = true

// MarketingCloud SDK: REQUIRED IMPLEMENTATION
@discardableResult

func configureSdk() -> Bool {

  var configBuilder = ConfigBuilder()

  // Enable logging for debugging early on. Debug level is not recommended for production apps, as significant data
  // about the SDK will be logged to the console.

  #if DEBUG
          SFMCSdk.setLogger(logLevel: .debug)
  #endif

  // Use the `MarketingCloudSdkConfigBuilder` to configure the MarketingCloud SDK. This gives you the maximum flexibility in SDK configuration.
  // The builder lets you configure the module parameters at runtime.

  let engagementConfiguration = MarketingCloudSdkConfigBuilder(appId: mcAppID)
          .setAccessToken(mcAccessToken)
          .setMarketingCloudServerUrl(URL(string: mcServerURL)!)
          .setMid(mcMid)
          .setLocationEnabled(mcLocationEnabled)
          .setAnalyticsEnabled(mcAnalyticsEnabled)
          .build()

  configBuilder = configBuilder
      .setEngagement(config: engagementConfiguration)

  let pushFeatureConfiguration = PushFeatureConfigBuilder()
      .setApplicationControlsBadging(true)
      .build()

  configBuilder = configBuilder
      .setPushFeature(config: pushFeatureConfiguration)

  // InAppMessageFeatureConfiguration
  let iamFeatureConfiguration = InAppMessagingFeatureConfigBuilder()
      .setEventDelegate(self)
      .setURLHandlingDelegate(self)
      .setInAppMessageFont(name: "HelveticaNeue")
  // Configures which permissions the iOS system dialog requests when the user taps a Push Primer in-app message button (defaults to [.alert, .sound, .badge] if not set).
      // .setNotificationAuthorizationOptions([.alert, .sound, .badge])
      .build()
  configBuilder = configBuilder
      .setInAppMessagingFeature(config: iamFeatureConfiguration)

  // InboxFeatureConfiguration
  let inboxFeatureConfiguration = InboxFeatureConfigBuilder()
      .setUnreadMessageBadgeEnabled(true)
      .setMarkMessageReadOnInboxNotificationOpen(true)
      .build()
  configBuilder = configBuilder
      .setInboxFeature(config: inboxFeatureConfiguration)

  // Set the completion handler to take action when all modules initialization is completed.
  // Seting the completion handler is optional.

  let completionHandler: ((_ status: [ModuleInitStatus]) -> Void) = { [weak self] status in
      DispatchQueue.main.async {
          self?.handleSDKInitializationCompletion(status: status)
      }
  }

  SFMCSdk.initializeSdk(configBuilder.build(), completion: completionHandler)

  return true
}

// MARK: - SDK Initialization Completion Handler

private func handleSDKInitializationCompletion(status: [ModuleInitStatus]) {
  var allSuccessful = true

  for moduleStatus in status {
      print("Module: \(moduleStatus.moduleName.rawValue), Status: \(moduleStatus.initStatus.rawValue)")

      if moduleStatus.initStatus == .success {
          // Handle successful initialization for each module
          switch moduleStatus.moduleName {
          case .engagement:
              // Handle successful initialization for Marketing cloud module
          case .pushFeature:
              // Handle successful initialization for Push Feature module
          case .inappMessagingFeature:
              // Handle successful initialization for In-App Feature module
          case .inboxFeature:
              // Handle successful initialization for Inbox Feature module
          default:
              break
          }
      } else if moduleStatus.initStatus == .error {
          allSuccessful = false
          // module failed to initialize, check logs for more details
      } else if moduleStatus.initStatus == .cancelled {
          allSuccessful = false
          // module initialization was cancelled (for example due to re-confirguration triggered before init was completed)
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
```

Next, update the code in your app for the features you use.

- [Update Imports](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v12_update_imports.md)
- [Inbox Messaging](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v12_inbox_messaging.md)
