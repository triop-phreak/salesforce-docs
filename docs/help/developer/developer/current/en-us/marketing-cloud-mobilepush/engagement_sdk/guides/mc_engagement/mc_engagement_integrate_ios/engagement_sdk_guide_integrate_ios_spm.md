---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d0739d41692260a61600518c5054bab2a69406b0e34b8390fef37f222ad1023
title: Implement the SDK with Swift Package Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_spm.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_spm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2590ab17ad042987d72a97a2aacae1e27eb8456ccbedfa25c264f7fff127e80a
products:
  - Marketing Cloud Engagement
---
# Implement the SDK with Swift Package Manager

Implement version 8.0.0 or later of the Salesforce Engagement SDK by using Swift Package Manager (SPM).


**SDK v12**


1. Open your project in Xcode.
2. Go to **Project Settings**.
3. On the Package Dependencies tab, click **+** to add a package.
4. Enter the repository URL and add these packages:
   - MarketingCloudSDK: https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS.git
   - PushFeatureSDK: https://github.com/salesforce-marketingcloud/push-feature-sdk-ios.git
   - InAppMessagingFeatureSDK: https://github.com/salesforce-marketingcloud/iam-feature-sdk-ios.git
   - InboxFeatureSDK: https://github.com/salesforce-marketingcloud/inbox-feature-sdk-ios.git
5. Review the package details and confirm to complete the installation.

The `InboxFeatureSDK` package adds Inbox support. See [Implement Inbox Messaging on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_inbox_messages/mc_engagement_inbox_messages_ios.md).


**SDK v11**


1. Open your project in Xcode.
2. Go to **Project Settings**.
3. On the Package Dependencies tab, click **+** to add a package.
4. Enter the repository URL and add these packages:
   - MarketingCloudSDK: https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS.git
   - PushFeatureSDK: https://github.com/salesforce-marketingcloud/push-feature-sdk-ios.git
   - InAppMessagingFeatureSDK: https://github.com/salesforce-marketingcloud/iam-feature-sdk-ios.git
5. Review the package details and confirm to complete the installation.

**SDK v10**


1. Open your project in Xcode.
2. Go to **Project Settings**.
3. On the Package Dependencies tab, click **+** to add a package.
4. Enter the repository URL and add these packages:
   - MarketingCloudSDK: https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS.git
   - PushFeatureSDK: https://github.com/salesforce-marketingcloud/push-feature-sdk-ios.git
5. Review the package details and confirm to complete the installation.

**SDK v8**


1. Open your project in Xcode.
2. Go to **Project Settings**.
3. On the Package Dependencies tab, click **+** to add a package.
4. Enter the repository URL and add these packages:
   - MarketingCloudSDK: https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS.git
   - SFMCSDK: https://github.com/salesforce-marketingcloud/sfmc-sdk-ios.git
5. Review the package details and confirm to complete the installation.


**note:** For SDK v10 and later, the `SFMCSDK` module is included automatically as a dependency of these packages. For SDK v8, add the `SFMCSDK` package directly.

After you install the dependencies, [configure the SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_configure.md).
