---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b4f8189431f6e359c2ce879badcb11e07df4b2d17024c2fb01f930099a0e62b
title: Supporting Catalyst in Mobile SDK Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-catalyst-support-in-mobile-sdk.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-catalyst-support-in-mobile-sdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 134f9e20657d28308b84027e5f172778aa041ca510eb5378acdbdf48c04987e4
products:
  - Mobile App
---
# Supporting Catalyst in Mobile SDK Apps

Beginning in version 9.1, Mobile SDK adds Catalyst support to its native frameworks. Catalyst is an Apple cross-platform product that enables iPad apps to run on Intel and Silicon Macs. Preparing Mobile SDK iPad apps to run on macOS is easy—it usually requires only a couple of additional settings in your iOS project configuration.

Mobile SDK supports macOS through Catalyst in the following frameworks:

- SalesforceSDKCommon
- SalesforceAnalytics
- SalesforceSDKCore
- SmartStore
- MobileSync

The following Mobile SDK frameworks don’t support Catalyst:

- SalesforceHybridSDK
- SalesforceReact
- SalesforceFileLogger framework (currently in development)

**note:** To run on macOS, all third-party frameworks that your app uses must also support Catalyst.

## Get Started with Catalyst

To configure your iPad apps for macOS, follow Apple’s [Turning on Mac Catalyst](https://developer.apple.com/tutorials/mac-catalyst/turning-on-mac-catalyst) tutorial. In the Mac version of your app, be sure to set the deployment target to **macOS 11**.

Mobile SDK also provides examples that demonstrate Catalyst support:

- [MobileSyncExplorerSwift](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/master/MobileSyncExplorerSwift) Template App

  - : You can use this template with the `forceios createwithtemplate` command to create a Catalyst-ready project.

- [RestAPIExlorer](https://github.com/forcedotcom/SalesforceMobileSDK-iOS/tree/dev/native/SampleApps/RestAPIExplorer) Sample App

  - :

## Special Considerations for Mobile SDK Security Features

Mobile SDK apps that use the following security features require special consideration for Catalyst.

- Passcode

  - : Passcode is a useful security gate for mobile devices such as iPhones and iPads. But does a passcode make sense when your app’s running on a Mac? We leave the decision to you—Mobile SDK passcode support is still available and works as expected on Macs.

- Snapshot

  - : Snapshot is essential on mobile devices for reasons that don’t apply to Macs. Mobile SDK automatically disables this feature in Mac versions of your app.
