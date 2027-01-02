---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 996b52525564178a73b93b85c43b3bc05b6c9fd2ece2df8172c1f15f18418201
title: UnsupportedWidgetException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-exceptions/classes/pushmodels-exceptions_UnsupportedWidgetException.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-exceptions_UnsupportedWidgetException.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1d02d7df5e86dac429cb2db8feda0a74eed28fd16b22d87a22995b2d7a213dc
products:
  - Marketing Cloud Engagement
---
# UnsupportedWidgetException

## Package

`com.salesforce.marketingcloud.pushmodels.exceptions`

## Overview

Thrown when an unsupported widget type is encountered in push notification JSON.

## Class Declaration

```kotlin
class UnsupportedWidgetException(type: String?) : PushException
```

## Inheritance

- Extends: `PushException`

## Constructors

### UnsupportedWidgetException

```kotlin
constructor(type: String?)
```

Creates an exception for an unsupported widget type.

**Parameters:**

- `type` - The unsupported widget type string (nullable)

## Module Information

- **Module**: Push Models Module v1.0.2
- **SDK**: Salesforce Marketing Cloud Unified SDK 11.0.0
- **Platform**: androidJvm
