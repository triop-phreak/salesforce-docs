---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 093d088340ee39268ab0aebaf9f667c387ee0fb3f989d597332a79b4f4ab4376
title: InvalidJsonException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-exceptions/classes/pushmodels-exceptions_InvalidJsonException.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-exceptions_InvalidJsonException.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dd755daccc1500b46a817322930d7935b823e3a9dfe8b9ddc4b1c5a5a2f7340
products:
  - Marketing Cloud Engagement
---
# InvalidJsonException

## Package

`com.salesforce.marketingcloud.pushmodels.exceptions`

## Description

An exception class thrown when push notification JSON has invalid structure or syntax.

## Class Declaration

```kotlin
class InvalidJsonException(message: String) : PushException
```

## Inheritance

- Extends: `PushException`

## Constructors

### InvalidJsonException

```kotlin
constructor(message: String)
```

Creates a new `InvalidJsonException` with the specified error message.

**Parameters:**

- `message`: `String` - The detail message describing the invalid JSON error
