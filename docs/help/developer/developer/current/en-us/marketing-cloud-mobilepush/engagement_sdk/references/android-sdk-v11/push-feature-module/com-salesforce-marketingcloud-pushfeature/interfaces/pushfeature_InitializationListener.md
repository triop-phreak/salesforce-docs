---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0512be8d9239bf8d21f37f3a4d93329569c453433348650cfa76e372f015eb8d
title: InitializationListener
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature/interfaces/pushfeature_InitializationListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature_InitializationListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de3e68d2d98fd06ec40c053a9d313af739b25eaa9d07e0f645993d1858b8c2f9
products:
  - Marketing Cloud Engagement
---
# InitializationListener

## Package

`com.salesforce.marketingcloud.pushfeature`

## Module Information

- **Module**: Push Feature Module
- **Version**: 2.0.0
- **SDK Version**: 11.0.0
- **Platform**: Android JVM

## Description

A functional interface that listens for the completion of PushFeature initialization. This interface provides a callback mechanism to be notified when the PushFeature module has finished its initialization process.

## Interface Declaration

```kotlin
fun interface InitializationListener
```

## Type

Functional Interface (Kotlin)

As a functional interface, `InitializationListener` can be implemented using lambda expressions, making it convenient for single-method callbacks.

## Methods

### complete

```kotlin
abstract fun complete(status: PushFeatureInitializationStatus)
```

Called when PushFeature initialization is complete.

**Parameters:**

- `status` - `PushFeatureInitializationStatus` - The initialization status result indicating whether initialization succeeded or failed

**Returns:**

- `void` (Unit in Kotlin)

## Usage Example

Since this is a functional interface, it can be implemented using a lambda:

```kotlin
val listener = InitializationListener { status ->
    // Handle initialization completion
    when (status) {
        // Handle different status cases
    }
}
```

Or as a traditional interface implementation:

```kotlin
val listener = object : InitializationListener {
    override fun complete(status: PushFeatureInitializationStatus) {
        // Handle initialization completion
    }
}
```

## Related Types

- `PushFeatureInitializationStatus` - Represents the result of the initialization process

## Source

[View on GitHub Pages](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature/-initialization-listener/index.html)
