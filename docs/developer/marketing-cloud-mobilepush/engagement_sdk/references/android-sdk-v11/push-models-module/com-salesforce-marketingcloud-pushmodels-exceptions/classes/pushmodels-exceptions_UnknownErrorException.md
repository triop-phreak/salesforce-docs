---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9ed56048a41bb0f364fffb98fde0bbc5f59bfecbd16daa56784fd8c3ce5c276
title: UnknownErrorException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-exceptions/classes/pushmodels-exceptions_UnknownErrorException.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-exceptions_UnknownErrorException.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d36095fcb7e982196a05011cf876536c34dfa8d8d017f5af9d500170baade65e
products:
  - Marketing Cloud Engagement
---
# UnknownErrorException

## Package

`com.salesforce.marketingcloud.pushmodels.exceptions`

## Module

Push Models Module v1.0.2

## Platform

androidJvm

## Description

Class thrown when unexpected errors occur during push notification processing.

## Class Declaration

```kotlin
class UnknownErrorException(cause: Throwable) : PushException
```

## Inheritance

- Extends: `PushException`
- Inherits from: `Throwable` (via PushException)

## Constructors

### UnknownErrorException

```kotlin
constructor(cause: Throwable)
```

**Parameters:**

- `cause`: `Throwable` - The underlying exception that caused this error
