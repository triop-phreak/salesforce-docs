---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1022faee23df46f9f745a18f8d54895f1db107dbf21f2b06da3d0eb62c5e56af
title: Upgrade Android to SDK Version 12
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v12.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v12.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca810a60badd992b032b7964955614ab94db17334c49f0e039e92cbcb2c06b61
products:
  - Marketing Cloud Engagement
---
# Upgrade Android to SDK Version 12

Upgrading to version 12 is a sequential process. To ensure a successful integration, you must first complete the [version 11 migration](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v11.md) before you apply the final version 12 updates.

**note:** Starting with version 12.0.0, the `marketingcloudsdk` dependency includes the Inbox modules, `inboxfeaturemodule` and `inboxmodelsmodule`. You don't add a separate Inbox dependency or repository. To use Inbox messaging, also pass an `InboxFeatureConfig` object when you configure the SDK.

The process for migrating your Android apps to version 12 of the SDK depends on which features you use. To start, update the configuration code in your app. Remove `setInboxEnabled` and `setMarkMessageReadOnInboxNotificationOpen` from `MarketingCloudConfig`, and pass an `InboxFeatureConfig` object as `inboxFeatureModuleConfig`. Call `SFMCSdk.configure` from the `onCreate` method of your `Application` class.

```kotlin
import android.app.Application
import com.salesforce.marketingcloud.MarketingCloudConfig
import com.salesforce.marketingcloud.inboxfeature.config.InboxFeatureConfig
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig

class MyApplication : Application() {
  override fun onCreate() {
    super.onCreate()
    SFMCSdk.configure(this, SFMCSdkModuleConfig.build {
      engagementModuleConfig = MarketingCloudConfig.builder().apply {
        // Your existing options, without setInboxEnabled
        // and setMarkMessageReadOnInboxNotificationOpen
      }.build(applicationContext)
      inboxFeatureModuleConfig = InboxFeatureConfig.builder()
        .setInboxEnabled(true) // default = true
        .setMarkMessageReadOnInboxNotificationOpen(true) // default = true
        .build()
    }) { initStatus ->
      // Handle initialization status
    }
  }
}
```

In Java, use the `SFMCSdkModuleConfig.Builder` class.

```java
import com.salesforce.marketingcloud.inboxfeature.config.InboxFeatureConfig;
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk;
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig;

SFMCSdkModuleConfig.Builder builder = new SFMCSdkModuleConfig.Builder();
builder.setEngagementModuleConfig(marketingCloudConfig);
builder.setInboxFeatureModuleConfig(InboxFeatureConfig.builder()
    .setInboxEnabled(true)
    .setMarkMessageReadOnInboxNotificationOpen(true)
    .build());
SFMCSdk.configure(getApplicationContext(), builder.build());
```

Next, update the code in your app for the features you use.

- [Update Imports](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v12_update_imports.md)
- [Inbox Messaging](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v12_inbox_messaging.md)
