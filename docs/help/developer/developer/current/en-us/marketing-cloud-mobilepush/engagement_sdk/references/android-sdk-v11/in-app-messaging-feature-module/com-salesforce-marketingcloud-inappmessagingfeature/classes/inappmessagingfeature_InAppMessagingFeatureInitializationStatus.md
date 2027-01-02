---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 100c0dbb708fb1ee4b70639814dd75e32b70f009d597145845237d99dfbb7315
title: InAppMessagingFeatureInitializationStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/in-app-messaging-feature-module/com-salesforce-marketingcloud-inappmessagingfeature/classes/inappmessagingfeature_InAppMessagingFeatureInitializationStatus.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagingfeature_InAppMessagingFeatureInitializationStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c97e1a54e8ff224687baf53ff279871226caf9015a02bf315182bcee6058d3fe
products:
  - Marketing Cloud Engagement
---
# InAppMessagingFeatureInitializationStatus

**Package:** `com.salesforce.marketingcloud.inappmessagingfeature`

**Module:** In App Messaging Feature Module v1.0.0

**SDK:** Salesforce Marketing Cloud Unified SDK 11.0.0

## Overview

```kotlin
class InAppMessagingFeatureInitializationStatus
```

A class that represents initialization status for the InAppMessagingFeature module. This follows the same design pattern used by the main SDK's InitializationStatus.

## Nested Types

### Status

```kotlin
enum Status : Enum<InAppMessagingFeatureInitializationStatus.Status>
```

An enumeration representing the overall result of InAppMessagingFeature module initialization.

**Values:**

- `SUCCESS` - Initialization completed successfully
- `COMPLETED_WITH_DEGRADED_FUNCTIONALITY` - Initialization finished but with reduced capabilities
- `FAILED` - Initialization failed, and the module isn't usable

## Properties

### status

```kotlin
val status: InAppMessagingFeatureInitializationStatus.Status
```

The initialization status of the InAppMessagingFeature.

---

### isUsable

```kotlin
val isUsable: Boolean
```

A boolean indicating whether the module initialized sufficiently to be functional. Returns `true` when status is either `SUCCESS` or `COMPLETED_WITH_DEGRADED_FUNCTIONALITY`.

---

### initializedComponents

```kotlin
val initializedComponents: List<String>
```

A list containing names of components that were successfully initialized. Useful for debugging module initialization problems.

---

### unrecoverableException

```kotlin
val unrecoverableException: Throwable?
```

Contains any unrecoverable exception encountered during initialization. Will be `null` if no such exception occurred.

## Related Classes

- [InAppMessagingFeature](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagingfeature_InAppMessagingFeature.md) - The main feature class this status relates to
