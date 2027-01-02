---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1fd6b72df95f2f7ef0b09676060ce62bd137d73061653632ff477c058070296
title: Configure React Native for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/configure-react-native-ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-react-native-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8670f40b197310310d71ae35b5267ef168c6e9a0919583118a32ab6bb2e1a3c
products:
  - Marketing Cloud Engagement
---
# Configure React Native for iOS

After installing React Native unified plugin packages, complete iOS setup.

## Install Pods

### Pods for Version 2

**note:** The version 12 native SDK pods, including `SFInboxFeatureSDK`, are hosted in the Marketing Cloud CocoaPods specs repository. Add the Marketing Cloud `source` line to the top of your `ios/Podfile` so that CocoaPods can resolve the SDK.

```
source 'https://github.com/salesforce-marketingcloud/cocoapods-specs.git'
source 'https://cdn.cocoapods.org/'
```

From your app's `ios` directory, install CocoaPods dependencies.

```
cd ios && pod install --repo-update
```

### Pods for Version 1

From your app's `ios` directory, install CocoaPods dependencies.

```
cd ios && pod install
```

## Configure APNs

Set up APNs in your Apple Developer account and upload credentials to your MobilePush (Marketing Cloud Engagement) administration configuration.

You can use either:

- APNs authentication key (`.p8`)
- APNs certificate (`.p12`)

## Configure SDK in App Startup

Configure the SDK in your AppDelegate.swift using the multi-module ConfigBuilder pattern.

### SDK Configuration for Version 2

In version 2, inbox is a standalone feature module. If your app uses inbox messages, add an inbox feature configuration with `InboxFeatureConfigBuilder`, and don't call `setInboxEnabled` or `setMarkMessageReadOnInboxNotificationOpen` on `MarketingCloudSdkConfigBuilder`.

```
import SFMCSDK
import MarketingCloudSDK
import InboxFeatureSDK

var configBuilder = ConfigBuilder()

if let appEndpoint = URL(string: appEndpointURL) {
    let engagementConfig = MarketingCloudSdkConfigBuilder(appId: appID)
        .setAccessToken(accessToken)
        .setMarketingCloudServerUrl(appEndpoint)
        .setMid(mid)
        .build()
    configBuilder = configBuilder.setEngagement(config: engagementConfig)
}

let inboxConfig = InboxFeatureConfigBuilder()
    .setMarkMessageReadOnInboxNotificationOpen(true)
    .setUnreadMessageBadgeEnabled(true)
    .build()
configBuilder = configBuilder.setInboxFeature(config: inboxConfig)

// Configure push and in-app messaging as needed.

SFMCSdk.initializeSdk(configBuilder.build()) { status in
    // Inspect the ModuleInitStatus for each module, including .inboxFeature
}
```

If you enable the SDK-managed unread inbox badge with `setUnreadMessageBadgeEnabled(true)`, call `setApplicationControlsBadging(false)` on `PushFeatureConfigBuilder` so that the SDK can update the app badge.

### SDK Configuration for Version 1

In version 1, enable inbox by calling `setInboxEnabled(true)` on `MarketingCloudSdkConfigBuilder`.

### SDK Configuration for All Versions

For detailed SDK configurations, see:

- Marketing Cloud Next: [Configure the iOS SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_ios/mc_next_integrate_ios_configure.md)
- Marketing Cloud Engagement: [Configure the iOS SDK](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_ios/mc_engagement_integrate_ios_configure.md)

## Enable Push Capabilities

In Xcode, enable:

- Push Notifications
- Background Modes with Remote Notifications

For more information, see:

- Marketing Cloud Next: [Enable Push Notifications](https://developer.salesforce.com/docs/mc_next/mc_next_push_notifications/mc_next_push_notifications_ios_enable.md)
- Marketing Cloud Engagement: [Enable Push Notifications](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_enable.md)
