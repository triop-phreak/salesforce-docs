---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 631d06b80c36c8a730be827d3aaa519aff056c959c88f36679d94b0ece092129
title: MobileAppMessagingInitializationStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/mobile-app-messaging-sdk/com-salesforce-marketingcloud-mobileappmessaging/classes/mobileappmessaging_MobileAppMessagingInitializationStatus.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mobileappmessaging_MobileAppMessagingInitializationStatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd1dc9f2f567e6568d13b5e7d5149543808195316d3e212de351ddf609270c12
products:
  - Marketing Cloud Engagement
---
# MobileAppMessagingInitializationStatus

**Package:** `com.salesforce.marketingcloud.mobileappmessaging`

**SDK Version:** 11.0.0

## Overview

The `MobileAppMessagingInitializationStatus` class provides detailed information about the initialization state of the MobileAppMessaging module. It reports the overall status, any errors encountered, and lists successfully initialized components.

## Class Declaration

```kotlin
class MobileAppMessagingInitializationStatus
```

## Nested Types

### Status

```kotlin
enum Status : Enum<MobileAppMessagingInitializationStatus.Status>
```

An enumeration representing the overall initialization outcome for the module.

**Values:**

- `SUCCESS` - All features initialized successfully
- `COMPLETED_WITH_DEGRADED_FUNCTIONALITY` - Some errors occurred but the module is still usable
- `FAILED` - The module failed to initialize and is not usable

## Properties

### initializedComponents

```kotlin
val initializedComponents: List<String>
```

A list containing the names of all components that were successfully initialized.

### isUsable

```kotlin
val isUsable: Boolean
```

Indicates whether the module can be used despite any initialization errors that may have occurred.

### status

```kotlin
val status: MobileAppMessagingInitializationStatus.Status
```

The current initialization status of the module.

### storageError

```kotlin
val storageError: Boolean
```

Returns `true` if storage initialization failed during the module setup process.

### unrecoverableException

```kotlin
val unrecoverableException: Throwable?
```

Contains an unrecoverable exception that occurred during initialization, or `null` if no such exception was encountered.

## Usage

This class is used to inspect the initialization state after attempting to initialize the MobileAppMessaging module, allowing developers to determine if the module is ready for use and diagnose any initialization issues.
