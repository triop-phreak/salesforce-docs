---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0da7bc1bf425aaf366aeca82b121edbdd892f7e2a51cfd1baffcb3fb969a1c1
title: Upgrade Android to SDK Version 8
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v8.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v8.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0e3447dacc74303e26c73f50812935d10ac95e6df99c62b31b21e7c70eac417
products:
  - Marketing Cloud Engagement
---
# Upgrade Android to SDK Version 8

The version 8.x update of the MobilePush Android SDK sets a more modern architectural foundation to enable a variety of improvements and all new features for future versions. The updated MobilePush SDK is designed with existing MobilePush customers in mind so that the upgrade path is light and straightforward.

## Add the New MobilePush Android SDK

Add the new MobilePush Android SDK version 8.x as a dependency to your `build.gradle` file, as shown in this example.

```java
implementation("com.salesforce.marketingcloud:marketingcloudsdk:8.x")
```

To use the latest SDK version, replace 8.x with the latest version number available on the [Change Log](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_changelog.md).

## Initialize the SDK

After you add the new SDK as a dependency, replace your existing initialization function to reference the new SDK. After your project retrieves the updated SDK version, the functions that must be modified are highlighted in your code.

Ensure that you update how you initialize the SDK. You must replace the previous [MarketingCloudSDK.init](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/7.4/com.salesforce.marketingcloud/-marketing-cloud-sdk/init.html) function with the new [SFMCSdk.configure](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/8.0/-s-f-m-c%20-s-d-k/com.salesforce.marketingcloud.sfmcsdk/-s-f-m-c-sdk/-companion/configure.html) function.

**note:** The `SFMCSdk.configure` function takes in [MarketingCloudConfig](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/9.0/-marketing%20-cloud%20-s-d-k/com.salesforce.marketingcloud/-marketing-cloud-config/index.html) as a parameter. This configuration is the same as the one you’re using for your existing implementation and doesn’t need to be changed.

## Update Identity Functions

Next, update the existing identity functions within the SDK according to the following instructions.

1. Set the identity or ID of a known user: Update your existing identity tracking function [setContactKey](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/7.4/com.salesforce.marketingcloud.registration/-registration-manager/-editor/set-contact-key.html) to instead use the new [setProfileID](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/8.0/-s-f-m-c%20-s-d-k/com.salesforce.marketingcloud.sfmcsdk.components.identity/-identity/set-profile-id.html) function.

2. Set the Attributes of a user: Update your existing identity tracking function [setAttribute](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/7.4/com.salesforce.marketingcloud.registration/-registration-manager/-editor/set-attribute.html) to instead use the new [setProfileAttributes](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/8.0/-s-f-m-c%20-s-d-k/com.salesforce.marketingcloud.sfmcsdk.components.identity/-identity/set-profile-attributes.html) function.

## Update Remaining Functions

Update all of the functions in your implementation to reference functions from the new SDK. All existing functions that require modification are highlighted as `deprecated` in your codebase.
