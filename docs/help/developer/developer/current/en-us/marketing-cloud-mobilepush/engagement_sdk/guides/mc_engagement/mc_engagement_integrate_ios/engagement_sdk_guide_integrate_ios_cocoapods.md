---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac727abe124e7d307529212ebd653cead4b53dea3df7e5ac7df781f9a2a1e94d
title: Implement the SDK with CocoaPods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_cocoapods.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_cocoapods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9758012c30a459c12c7f33bb7791bcbdd92b9af631f2128761990a9787879ac3
products:
  - Marketing Cloud Engagement
---
# Implement the SDK with CocoaPods

To add the SDK as a dependency in your app’s Podfile, add the pod to your Xcode project. See _Using CocoaPods_: [Adding Pods to an Xcode project](https://guides.cocoapods.org/using/using-cocoapods.html).


**SDK v12**


**note:** The Marketing Cloud SDK pods are now hosted in the Marketing Cloud CocoaPods specs repository. Add the Marketing Cloud `source` line to your Podfile alongside your existing sources so that CocoaPods can resolve the SDK.

```swift
source 'https://github.com/salesforce-marketingcloud/cocoapods-specs.git'
source 'https://cdn.cocoapods.org/'

target 'MyApp' do
  pod 'MarketingCloudSDK'
  pod 'SFPushFeatureSDK'
  pod 'SFInAppMessagingFeatureSDK'
  pod 'SFInboxFeatureSDK'
end
```

The `SFInboxFeatureSDK` pod adds Inbox support. See [Implement Inbox Messaging on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_inbox_messages/mc_engagement_inbox_messages_ios.md).


**SDK v11**


```swift
target 'MyApp' do
  pod 'MarketingCloudSDK'
  pod 'SFPushFeatureSDK'
  pod 'SFInAppMessagingFeatureSDK'
end
```


**SDK v10**


```swift
target 'MyApp' do
  pod 'MarketingCloudSDK'
  pod 'SFPushFeatureSDK'
end
```


**SDK v8**


```swift
target 'MyApp' do
  pod 'MarketingCloudSDK'
end
```



**important:** The pods listed in these examples include the `SFMCSDK` module automatically. Don't add the module to your podfile manually.

Next, open the .xcworkspace created by the install process using Xcode and start using the SDK.

**important:** Don’t open .xcodeproj directly. Opening a project file instead of a workspace can lead to errors.

After you install the dependencies, [configure the SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_configure.md).
