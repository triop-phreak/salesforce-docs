---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15bd9c6e1d5caa50d650d96c99b7f3ef3906215db4851a3019732dce5b9e8f43
title: Implement the SDK Manually
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_manual.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_manual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f76705335cf3bd628d1a650c992c8cbb982eec16e8ef5b1fe5bc0026328c614
products:
  - Marketing Cloud Engagement
---
# Implement the SDK Manually

If you don’t use SPM or CocoaPods, you can implement the SDK manually. The frameworks that you add to your project depend on which version of the SDK you use.

**important:** Download these frameworks only from the linked GitHub repositories.


**SDK v12**


1. Download the latest versions of the frameworks:

- MarketingCloudSDK: https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS.git
- PushFeatureSDK: https://github.com/salesforce-marketingcloud/push-feature-sdk-ios.git
- SFMCSDK: https://github.com/salesforce-marketingcloud/sfmc-sdk-ios.git
- AppGroupSDK: https://github.com/salesforce-marketingcloud/app-group-internal-sdk.git
- InAppMessagingFeatureSDK: https://github.com/salesforce-marketingcloud/iam-feature-sdk-ios.git
- InboxFeatureSDK: https://github.com/salesforce-marketingcloud/inbox-feature-sdk-ios.git

2. Copy the relevant .xcframework directories into your project folder.
3. In Xcode, open your project and select the appropriate target.
4. In the general settings for the target, add the required .xcframework files to Frameworks, Libraries, and Embedded Content.
5. In Build Settings, add `-ObjC` to Other Linker Flags.

The `InboxFeatureSDK` framework adds Inbox support. See [Implement Inbox Messaging on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_inbox_messages/mc_engagement_inbox_messages_ios.md).


**SDK v11**


1. Download the latest versions of the frameworks:

- MarketingCloudSDK: https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS.git
- PushFeatureSDK: https://github.com/salesforce-marketingcloud/push-feature-sdk-ios.git
- SFMCSDK: https://github.com/salesforce-marketingcloud/sfmc-sdk-ios.git
- AppGroupSDK: https://github.com/salesforce-marketingcloud/app-group-internal-sdk.git
- InAppMessagingFeatureSDK: https://github.com/salesforce-marketingcloud/iam-feature-sdk-ios.git

2. Copy the relevant .xcframework directories into your project folder.
3. In Xcode, open your project and select the appropriate target.
4. In the general settings for the target, add the required .xcframework files to Frameworks, Libraries, and Embedded Content.
5. In Build Settings, add `-ObjC` to Other Linker Flags.

**SDK v10**


1. Download the latest versions of the frameworks:

- MarketingCloudSDK: https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS.git
- PushFeatureSDK: https://github.com/salesforce-marketingcloud/push-feature-sdk-ios.git
- SFMCSDK: https://github.com/salesforce-marketingcloud/sfmc-sdk-ios.git

2. Copy the relevant .xcframework directories into your project folder.
3. In Xcode, open your project and select the appropriate target.
4. In the general settings for the target, add the required .xcframework files to Frameworks, Libraries, and Embedded Content.
5. In Build Settings, add `-ObjC` to Other Linker Flags.

**SDK v8**


1. Download the latest versions of the frameworks:

- MarketingCloudSDK: https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS.git
- SFMCSDK: https://github.com/salesforce-marketingcloud/sfmc-sdk-ios.git

2. Copy the relevant .xcframework directories into your project folder.
3. In Xcode, open your project and select the appropriate target.
4. In the general settings for the target, add the required .xcframework files to Frameworks, Libraries, and Embedded Content.
5. In Build Settings, add `-ObjC` to Other Linker Flags.


After you install the dependencies, [configure the SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_configure.md).
