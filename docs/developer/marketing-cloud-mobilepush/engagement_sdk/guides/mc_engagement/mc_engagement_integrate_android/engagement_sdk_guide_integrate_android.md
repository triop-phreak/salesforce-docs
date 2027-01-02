---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6d162e8c3d54173f706ee1b4deb6e439355fbc6e54a7b38c8bd086721f32599
title: Integrate the MobilePush Android SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_android/engagement_sdk_guide_integrate_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0aed1e3645a8bccd764c53198c90cc79684371147da63c8f75fcf3d13fcbd660
products:
  - Marketing Cloud Engagement
---
# Integrate the MobilePush Android SDK

Integrate the Salesforce Engagement SDK for Android and its dependencies into your app. The integration involves adding the SDK repository within **dependencyResolutionManagement** in `settings.gradle`, and the `marketingcloudsdk` dependency in your app’s module-level `build.gradle` file, as shown in this example. To use the latest SDK version, replace `{currentVersion}` in this code sample with the latest version number available on the [SDK Releases page](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-Android/releases).

**note:** To use the latest patch release automatically, use a dynamic version in the form `major.minor.+` instead of an exact version number, for example, `12.0.+`.

```java
dependencyResolutionManagement {
    repositories {
        maven { url "https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/repository" }
        // other repositories
    }
}

dependencies {
  implementation 'com.salesforce.marketingcloud:marketingcloudsdk:{currentVersion}'
}
```

The SDK doesn’t declare the Google Play Services Location or AltBeacon libraries as required dependencies for Android apps. If your application requires these features, [enable them](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_location_messages/mc_engagement_location_messages_android.md).
