---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66c06008f854310e5cad9d48777f14aab52d445933899254947bd5cf22e9e181
title: In-App Messaging in Android Apps That Use SDK Version 11
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v11_in_app_messaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v11_in_app_messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fc09e34159ba4c0fa7145238a56745e4e5984f58e982a50b7368730df974617
products:
  - Marketing Cloud Engagement
---
# In-App Messaging in Android Apps That Use SDK Version 11

## Overview

In version 11, the In-App Messaging component was migrated to a standalone feature module. This migration involves the following key changes:

- **Package Name Changes:** Updated to reflect the new modular structure.
- **New Configuration Pattern:** In-App Messaging can now be configured at SDK configuration time (recommended).
- **Updated Event Listener:** Added the `InAppMessageCloseAction` function parameter to the `didCloseMessage` function in the `InAppMessageManager.EventListener`.

## Configuration

In-App Messaging configuration is now performed at SDK Configuration time. While this approach is recommended, previous runtime configuration options remain available through the new `InAppMessagingFeatureModule` class.

**Note:** You can no longer access the `InAppMessageManager` through the Marketing Cloud SDK as it has been removed from the core library.

## How to Configure In-App Messaging in Android SDK v11

```
kotlin
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder().apply {
    // set configuration options for In App Messaging
  }.build()
})
```

```
kotlin
InAppMessagingFeature.requestSdk { inAppMessagingFeatureModule ->
    // set configuration options for In App Messaging
}
```

For more information see, [Implement In-App Messaging on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/implement-in-app-messaging-android.html).
