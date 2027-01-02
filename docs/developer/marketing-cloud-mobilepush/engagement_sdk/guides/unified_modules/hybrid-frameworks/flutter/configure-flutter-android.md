---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eaa86aac78fed375ff78871084edae8fbaf926d591497280769b242f9f5da717
title: Configure Flutter for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/configure-flutter-android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28badbcf4f0b4f0b6352c3ca838761af8aa984410db79e062abeb438cdf3f2bc
products:
  - Marketing Cloud Engagement
---
# Configure Flutter for Android

After you install the unified Flutter packages, finish setting up your Android development environment.

## Add the Marketing Cloud SDK Repository

Add the Marketing Cloud Android SDK Maven repository to your project-level `android/build.gradle`.

```
allprojects {
    repositories {
        maven { url "https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/repository" }
    }
}
```

## Configure Firebase

To provide Firebase Cloud Messaging credentials:

1. Add your `google-services.json` to `android/app/`.
2. Apply the Google Services plugin.
3. If your app initializes Firebase manually, make sure that Firebase is initialized before the SDK initialization.

## Initialize SDK in Application Startup

Configure the SDK in your main application (`MainApplication.kt`) using the multi-module ConfigBuilder pattern.

### SDK Initialization for Version 2

In version 2, inbox is a standalone feature module. If your app uses inbox messages, add an `inboxFeatureModuleConfig` block, and don't call `setInboxEnabled` on `MarketingCloudConfig`.

```
import com.salesforce.marketingcloud.MarketingCloudConfig
import com.salesforce.marketingcloud.inboxfeature.config.InboxFeatureConfig
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig

SFMCSdk.configure(this, SFMCSdkModuleConfig.build {
    engagementModuleConfig = MarketingCloudConfig.builder()
        .setApplicationId(BuildConfig.MC_APP_ID)
        .setAccessToken(BuildConfig.MC_ACCESS_TOKEN)
        .setMarketingCloudServerUrl(BuildConfig.MC_SERVER_URL)
        .setMid(BuildConfig.MC_MID)
        .build(this@Application)

    // Configure pushFeatureModuleConfig and inAppMessagingFeatureModuleConfig as needed.

    inboxFeatureModuleConfig = InboxFeatureConfig.builder()
        .setInboxEnabled(true)
        .setMarkMessageReadOnInboxNotificationOpen(true)
        .build()
}) { initStatus ->
    Log.i("SFMC", "SFMC SDK initialization status: $initStatus")
}
```

### SDK Initialization for Version 1

In version 1, enable inbox by calling `setInboxEnabled(true)` on `MarketingCloudConfig.builder()`.

### Android Setup for All Versions

For detailed Android setup instructions, see:

- Marketing Cloud Next: [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_android/mc_next_integrate_android.md)
- Marketing Cloud Engagement: [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_android/engagement_sdk_guide_integrate_android.md)

## Android SDK Versions

### Android SDK Versions for Version 2

| Android Artifact              | Version |
| ----------------------------- | ------- |
| `sfmcsdk`                     | 3.3.+   |
| `marketingcloudsdk`           | 12.0.+  |
| `pushfeaturemodule`           | 2.1.+   |
| `inappmessagingfeaturemodule` | 1.1.+   |
| `inboxfeaturemodule`          | 1.0.+   |
| `mobileappmessagingsdk`       | 1.3.+   |

Gradle resolves the inbox feature module from the Marketing Cloud Maven repository. You don't need any additional repository configuration.

### Android SDK Versions for Version 1

| Android Artifact              | Version |
| ----------------------------- | ------- |
| `sfmcsdk`                     | 3.1.+   |
| `marketingcloudsdk`           | 11.0.+  |
| `pushfeaturemodule`           | 2.0.+   |
| `inappmessagingfeaturemodule` | 1.0.+   |
| `mobileappmessagingsdk`       | 1.1.+   |

## Next Step

If your app provides cross-platform support, verify the iOS setup.

- [Configure Flutter for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-ios.md)
