---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a5bafc26014a54843cc0e108725847d680ed278f3ab684e01d28c6a0f39dd74
title: Configure React Native for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/configure-react-native-android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-react-native-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ed2ebfc272405111ca8303a4e57abdcfdaed11887ec411305b5cddb0ac0095a
products:
  - Marketing Cloud Engagement
---
# Configure React Native for Android

After installing React Native unified packages, complete Android setup.

## Add Repository and Dependencies

Add the Marketing Cloud Android SDK Maven repository to your project `android/build.gradle`.

## Configure Firebase

To provide Firebase Cloud Messaging credentials:

1. Add `google-services.json` to `android/app`.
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
        .build(this@MainApplication)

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

## Next Step

If your app provides cross-platform support, verify the iOS setup.

- [Configure React Native for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-react-native-ios.md)
