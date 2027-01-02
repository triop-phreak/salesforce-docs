---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3a0033478c2f1935b552af96295f595d3c13e652d695a50f721d328084ae4ce
title: Add the SDK Dependencies by using CocoaPods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_ios/mc_next_integrate_ios_cocoapods.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_cocoapods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e57de488f6f37403000e9789a624aaf8d4b0a3598700e0af9df113b55d0178db
products:
  - Marketing Cloud Engagement
---
# Add the SDK Dependencies by using CocoaPods

To add the Mobile App Messaging SDK as a dependency in your app’s Podfile, add the pod to your Xcode project. See _Using CocoaPods_: [Adding Pods to an Xcode project](https://guides.cocoapods.org/using/using-cocoapods.html).

1. Use the code example for your SDK version to specify the dependencies in your app’s Podfile.


**SDK v3.0.0**


   **note:** The Marketing Cloud SDK pods are now hosted in the Marketing Cloud CocoaPods specs repository. Add the Marketing Cloud `source` line to your Podfile alongside your existing sources so that CocoaPods can resolve the SDK.

   ```swift
   source 'https://github.com/salesforce-marketingcloud/cocoapods-specs.git'
   source 'https://cdn.cocoapods.org/'

   target 'MyApp' do
     pod 'SFPushFeatureSDK'
     pod 'SFMobileAppMessagingSDK'
     pod 'SFInAppMessagingFeatureSDK'
     pod 'SFInboxFeatureSDK'
   end
   ```

   The `SFInboxFeatureSDK` pod adds Mobile Inbox support. See [Implement Mobile Inbox on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_inbox_messages/mc_next_inbox_messages_ios.md).


**SDK v2.0.0 and earlier**


   ```swift
   target 'MyApp' do
     pod 'SFPushFeatureSDK'
     pod 'SFMobileAppMessagingSDK'
     pod 'SFInAppMessagingFeatureSDK'
   end
   ```



   **important:** The pods listed in these examples include the `SFMCSDK` module automatically. Don't add the module to your podfile manually.

2. Open the `.xcworkspace` created by the installation process in Xcode.

   **important:** Don’t open `.xcodeproj` directly. Opening a project file instead of a workspace can lead to errors.

3. After you add the dependencies, [configure the SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_configure.md).
