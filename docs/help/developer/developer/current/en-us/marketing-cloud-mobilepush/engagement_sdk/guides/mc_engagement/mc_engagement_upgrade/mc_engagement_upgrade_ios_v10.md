---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 110da7cfa9bf419c19586264a2d9a9b38179ffd0d89bb851fb17567a06ca014c
title: Upgrade iOS to SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e02cd45bb62f8bce38262ba0afd9ab27ebc928d20d5b93603e3c19c90a7ed9e5
products:
  - Marketing Cloud Engagement
---
# Upgrade iOS to SDK Version 10

The process for migrating your iOS apps to version 10 of the SDK depends on which features you use. To start the process of migrating your apps, use this code example to update the initialization code in your app to use version 10 of the SDK.

```swift
// Marketing Cloud SDK Configuration
let mcAppID = "YOUR_MARKETING_CLOUD_APP_ID"
let mcAccessToken = "YOUR_MARKETING_CLOUD_ACCESS_TOKEN"
let mcServerURL = "YOUR_MARKETING_CLOUD_SERVER_URL"
let mcMid = "YOUR_MARKETING_CLOUD_MID"

// Define features of Marketing Cloud your app will use.
let mcInboxEnabled = false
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
    .setInboxEnabled(mcInboxEnabled)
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

- [Update CocoaPods Imports](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_cocoapods.md)
- [Register Contacts](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_register_contacts.md)
- [Contact Dissociation](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_contact_dissociation.md)
- [Set Contact Attributes](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_contact_attributes.md)
- [Set Contact Tags](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_contact_tags.md)
- [Set Runtime Toggles](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_runtime_toggles.md)
- [In-App Messaging](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_in_app_messaging.md)
- [Location Messaging](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_location_messaging.md)
- [Analytics](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_analytics.md)
