---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bb55ba9a10675641592b31e07fc57a6f1f2ec1336a4de7d7e73771987c360f8
title: WhenReadyListener
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/in-app-messaging-feature-module/com-salesforce-marketingcloud-inappmessagingfeature/interfaces/inappmessagingfeature_WhenReadyListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagingfeature_WhenReadyListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0b781cd79619b3beb7cbd3c8ef07455ef99b9394b681729d39fc1b89b3a688e
products:
  - Marketing Cloud Engagement
---
# WhenReadyListener

**Package:** `com.salesforce.marketingcloud.inappmessagingfeature`

**Module:** In App Messaging Feature Module v1.0.0

## Description

A functional interface that provides a callback mechanism to receive a valid `InAppMessagingFeature` instance when it becomes ready for use.

## Usage Example

```kotlin
InAppMessagingFeature.requestSdk { inAppMessagingFeature ->
    val manager = inAppMessagingFeature.getInAppMessageManager()
    // Show a previously blocked message by its ID
    manager.showMessage("message-id")
}
```

## Functions

### ready

```kotlin
abstract fun ready(inAppMessagingFeature: InAppMessagingFeature)
```

Invoked when the `InAppMessagingFeature` is initialized and ready to be used.

**Parameters:**

- `inAppMessagingFeature` - The ready-to-use `InAppMessagingFeature` instance

## See Also

- `InAppMessagingFeature.Companion.requestSdk`
- `InAppMessagingFeature`

---

_Part of the Salesforce Marketing Cloud Unified SDK 11.0.0_
