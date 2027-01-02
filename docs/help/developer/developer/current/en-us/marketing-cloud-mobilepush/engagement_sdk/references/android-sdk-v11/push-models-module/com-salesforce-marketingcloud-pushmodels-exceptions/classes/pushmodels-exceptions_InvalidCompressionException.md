---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97e373be77e56ffd6c5d168582e8b654f24a0c410f6672b9aeb2ae2dfcfa5adb
title: InvalidCompressionException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-exceptions/classes/pushmodels-exceptions_InvalidCompressionException.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-exceptions_InvalidCompressionException.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca43503bc19d4dbe922ee407f8899d49b5684f6d42ace89fded8d4e22e354477
products:
  - Marketing Cloud Engagement
---
# InvalidCompressionException

## Package

`com.salesforce.marketingcloud.pushmodels.exceptions`

## Description

An exception class that is thrown when push notification data contains invalid compression. This class extends `PushException`.

## Inheritance

```kotlin
class InvalidCompressionException : PushException
```

## Constructors

### InvalidCompressionException

```kotlin
constructor(message: String)
```

Creates a new `InvalidCompressionException` with the specified error message.

**Parameters:**

- `message`: `String` - The error message describing the invalid compression issue

## Module Information

- **Module**: Push Models Module v1.0.2
- **SDK**: Salesforce Marketing Cloud Unified SDK
- **Target**: androidJvm

## Source

[View on GitHub Pages](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushmodelsmodule/com.salesforce.marketingcloud.pushmodels.exceptions/-invalid-compression-exception/index.html)
