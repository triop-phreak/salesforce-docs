---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00176943a8bc5ccae0b5fa427f706f87f35238c3ec8fbf06e59dccba62c142ee
title: InitializationState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk/enums/sfmcsdk_InitializationState.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk_InitializationState.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d68d0f0d5a36f0b76a67dbea6efd4cd1b1f115b54d85b6dfa60ff34e5e38051c
products:
  - Marketing Cloud Engagement
---
# InitializationState

**Package:** `com.salesforce.marketingcloud.sfmcsdk`  
**Version:** 11.0.0  
**Platform:** androidJvm

## Description

The `InitializationState` enum represents the current initialization state of the Salesforce Marketing Cloud (SFMC) SDK. This enum allows developers to track and respond to different phases of the SDK's initialization lifecycle.

## Enum Values

### NONE

SDK has not started initialization.

### INITIALIZING

SDK is currently in the process of initializing.

### READY

SDK has completed initialization successfully and is ready for use.

### ERROR

SDK initialization failed due to an error.

## Properties

### entries

Returns an immutable list representation of all enum entries in declaration order.

```kotlin
val entries: EnumEntries<InitializationState>
```

## Methods

### valueOf

Returns the enum constant matching the specified name. The string must exactly match an enum constant identifier (no whitespace allowed).

```kotlin
fun valueOf(value: String): InitializationState
```

**Parameters:**

- `value` - String name of the enum constant

**Returns:**

- `InitializationState` - The enum constant with the specified name

### values

Returns an array of all enum constants in declaration order.

```kotlin
fun values(): Array<InitializationState>
```

**Returns:**

- `Array<InitializationState>` - Array containing all enum constants

## Usage Example

```kotlin
// Check SDK initialization state
val state = SFMCSdk.getInitializationState()
when (state) {
    InitializationState.NONE -> {
        // SDK not started
    }
    InitializationState.INITIALIZING -> {
        // SDK is initializing
    }
    InitializationState.READY -> {
        // SDK is ready to use
    }
    InitializationState.ERROR -> {
        // Handle initialization error
    }
}
```
