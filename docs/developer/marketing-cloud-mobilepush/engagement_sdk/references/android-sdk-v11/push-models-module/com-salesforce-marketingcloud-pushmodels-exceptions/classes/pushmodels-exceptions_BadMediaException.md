---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36298a6be4ccada7be0366fe80f06bf758d1c2d6f7b63138f9b9f67c47903ecf
title: BadMediaException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-exceptions/classes/pushmodels-exceptions_BadMediaException.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-exceptions_BadMediaException.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90b411f615dc43d52e4965a62df7dc57f76a358077082f88d90e24aca7476117
products:
  - Marketing Cloud Engagement
---
# BadMediaException

## Package

`com.salesforce.marketingcloud.pushmodels.exceptions`

## Module

Push Models Module v1.0.2

## Platform

androidJvm

## Inheritance Hierarchy

```kotlin
PushException
  └── BadMediaException
```

## Description

This exception class is thrown when a media resource at a specified URL cannot be loaded.

## Class Declaration

```kotlin
class BadMediaException(url: String) : PushException
```

## Constructors

### BadMediaException

```kotlin
constructor(url: String)
```

Creates a new `BadMediaException` instance.

**Parameters:**

- `url` (String) - The URL of the media resource that failed to load

## Members

This class inherits members from `PushException` but does not define additional public methods or properties beyond the constructor.
