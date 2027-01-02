---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1a736e842ac557efafe11f31719fcb1b81984f8f003f7ab33746e613d0fbb19
title: PushFeatureInitializationStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature/classes/pushfeature_PushFeatureInitializationStatus.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature_PushFeatureInitializationStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fedd6ae5fc459f2d2732d2363869bfcb9e93cb4592af0f3da0c8d184e35e52a
products:
  - Marketing Cloud Engagement
---
# PushFeatureInitializationStatus

## Package

`com.salesforce.marketingcloud.pushfeature`

## Description

Represents the initialization status of the PushFeature module, following the same pattern as the main SDK's InitializationStatus. This class provides information about the outcome of the PushFeature module's initialization process and helps diagnose any issues that may have occurred.

## Type

`class`

## Properties

### `initializedComponents`

- **Type:** `List<String>`
- **Description:** List of component names initialized in the module. Useful for debugging initialization issues.

### `isUsable`

- **Type:** `Boolean`
- **Description:** Indicates if the module initialized enough to be usable. Returns `true` when status is `SUCCESS` or `COMPLETED_WITH_DEGRADED_FUNCTIONALITY`.

### `pushManagerError`

- **Type:** `Boolean`
- **Description:** Indicates if an error occurred while initializing the push manager.

### `status`

- **Type:** `PushFeatureInitializationStatus.Status`
- **Description:** Initialization status of the PushFeature module.

### `unrecoverableException`

- **Type:** `Throwable?`
- **Description:** If an unrecoverable exception occurred during initialization, it can be accessed here. This property is nullable.

## Nested Types

### Status

**Type:** `enum class Status : Enum<PushFeatureInitializationStatus.Status>`

Represents the overall outcome of the PushFeature module's initialization. It has these values.

#### `SUCCESS`

Indicates that the PushFeature module initialized successfully without any issues.

#### `COMPLETED_WITH_DEGRADED_FUNCTIONALITY`

Indicates that the PushFeature module completed initialization but with some reduced functionality. The module is still usable but may not have all features available.

#### `FAILED`

Indicates that the module couldn't initialize and isn't usable.
