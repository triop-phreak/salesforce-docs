---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca3d3a947912094d944a056076549e4d4807fcc5251ea13d16ed07a478faec8d
title: Update Imports in Android Apps That Use SDK Version 11
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v11_update_imports.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v11_update_imports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2b1c1321e7d7484a1095de053d16eff391f3c23d8b6422de595f0efab32b420
products:
  - Marketing Cloud Engagement
---
# Update Imports in Android Apps That Use SDK Version 11

In Version 11, the In-App Messaging classes have been relocated to new packages to support a more modular architecture. Update your import statements and access patterns.

## Updated Import Path

Replace the import with the simplified version:

| Class      | Old Import Path                                             | New Import Path (SDK 11)                   |
| ---------- | ----------------------------------------------------------- | ------------------------------------------ |
| UrlHandler | `com.salesforce.marketingcloud.pushfeature.push.UrlHandler` | `com.salesforce.marketingcloud.UrlHandler` |

```kotlin
import com.salesforce.marketingcloud.UrlHandler
```

## In-App Messaging Package Changes

Update your existing imports to point to the new package locations:

| Feature / Class     | Old Import Path                                                  | New Import Path (SDK 11)                                                                                                                                                                 |
| ------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| InAppMessage        | `com.salesforce.marketingcloud.messages.iam.InAppMessage`        | `com.salesforce.marketingcloud.inappmessaging.models.InAppMessage`                                                                                                                       |
| InAppMessageManager | `com.salesforce.marketingcloud.messages.iam.InAppMessageManager` | `com.salesforce.marketingcloud.inappmessagingfeature.InAppMessageManager`                                                                                                                |
| Config (New)        | —                                                                | Access the `InAppMessageManager` through `InAppMessagingFeatureConfig.requestSdk` and add `com.salesforce.marketingcloud.inappmessagingfeature.config.InAppMessagingFeatureConfig`.      |
| Close Action (New)  | —                                                                | Add `com.salesforce.marketingcloud.inappmessagingfeature.InAppMessageCloseAction` if you are implementing `InAppMessageManager.EventListener` to import the `didClose` action parameter. |

```kotlin
import com.salesforce.marketingcloud.inappmessaging.models.InAppMessage
import com.salesforce.marketingcloud.inappmessagingfeature.InAppMessageCloseAction
import com.salesforce.marketingcloud.inappmessagingfeature.InAppMessageManager
import com.salesforce.marketingcloud.inappmessagingfeature.config.InAppMessagingFeatureConfig
```
