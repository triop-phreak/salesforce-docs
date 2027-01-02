---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c123a010427c38329beb659f495b4a2e23722e69262629a91509a31bcee4332
title: MissingFieldException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-exceptions/classes/pushmodels-exceptions_MissingFieldException.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-exceptions_MissingFieldException.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b545bc8d55b08ef47d7b5ccbf0c9390f4b39a1df4ed196f436127e1710132d33
products:
  - Marketing Cloud Engagement
---
# MissingFieldException

## Package

`com.salesforce.marketingcloud.pushmodels.exceptions`

## Module

Push Models Module v1.0.2

## Description

Thrown when a required field is missing from push notification JSON.

## Inheritance Hierarchy

```
kotlin.Any
  └── com.salesforce.marketingcloud.pushmodels.exceptions.PushException
        └── com.salesforce.marketingcloud.pushmodels.exceptions.MissingFieldException
```

## Class Declaration

```kotlin
class MissingFieldException(fieldName: String) : PushException
```

## Platform

- **Target:** androidJvm
- **SDK Version:** 11.0.0

## Constructors

### MissingFieldException

```kotlin
constructor(fieldName: String)
```

Creates a new MissingFieldException for a required field that was not found in the push notification data.

**Parameters:**

- `fieldName`: String - The name of the missing required field

## Usage

This exception is part of the Salesforce Marketing Cloud Unified SDK and is used specifically for handling errors when parsing push notification data that lacks required fields. It extends `PushException` to provide specific error handling for missing field scenarios in push notification processing.

## Source

https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushmodelsmodule/com.salesforce.marketingcloud.pushmodels.exceptions/-missing-field-exception/index.html
