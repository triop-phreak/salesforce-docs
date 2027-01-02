---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3bd243aaacbce67db41bd9fada3d89481ebba7342a75c325525b09341eb177c
title: InitializationStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud/classes/_InitializationStatus.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/_InitializationStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a5d5301f52fa2a7f3351cb9f4648cebb2fd05ab9e041eb04e8dd18e4e430722
products:
  - Marketing Cloud Engagement
---
# InitializationStatus

## Package

`com.salesforce.marketingcloud`

## Description

A class that represents the initialization status of the MarketingCloudSdk.

---

## Nested Types

### Status

```kotlin
enum Status : Enum<InitializationStatus.Status>
```

Enumeration representing the overall outcome of the SDK's initialization.

**Values:**

- `SUCCESS` - SDK initialized successfully
- `COMPLETED_WITH_DEGRADED_FUNCTIONALITY` - SDK initialized but with reduced functionality
- `FAILED` - SDK initialization failed

---

## Properties

### status

```kotlin
@JvmField
val status: InitializationStatus.Status
```

The initialization status of the SDK.

### isUsable

```kotlin
@JvmField
val isUsable: Boolean
```

Whether the SDK initialized sufficiently to be usable. Returns `true` when status is `SUCCESS` or `COMPLETED_WITH_DEGRADED_FUNCTIONALITY`.

### initializedComponents

```kotlin
@JvmField
val initializedComponents: List<String>
```

List of component names that were initialized. Useful for debugging initialization issues.

### encryptionChanged

```kotlin
@JvmField
val encryptionChanged: Boolean
```

Whether the encryption key changed since the last `init` call. When `true`, all previously stored data has been cleared.

### storageError

```kotlin
@JvmField
val storageError: Boolean
```

Whether an error occurred initializing SDK storage. When `true`, the SDK cannot store information and status will be `FAILED`.

### playServicesStatus

```kotlin
@JvmField
val playServicesStatus: Int
```

The availability status returned by `GoogleApiAvailability`.

### playServicesMessage

```kotlin
@JvmField
val playServicesMessage: String?
```

The error message from `playServicesStatus`, if any.

### sslProviderEnablementError

```kotlin
@JvmField
val sslProviderEnablementError: Boolean
```

Whether an error occurred calling `ProviderInstaller.installIfNeeded()` to ensure required SSL providers are available.

### locationsError

```kotlin
@JvmField
val locationsError: Boolean
```

Whether an error occurred initializing the location manager (when geofencing or proximity are enabled).

### messagingPermissionError

```kotlin
@JvmField
val messagingPermissionError: Boolean
```

Whether region messaging couldn't be enabled due to missing `ACCESS_FINE_LOCATION` or `ACCESS_BACKGROUND_LOCATION` permissions.

### proximityError

```kotlin
@JvmField
val proximityError: Boolean
```

Whether an error occurred initializing the proximity manager. Check `getSdkState()` for details.

### unrecoverableException

```kotlin
@JvmField
val unrecoverableException: Throwable?
```

Any unrecoverable exception encountered during initialization.

---

## Version

11.0.0
