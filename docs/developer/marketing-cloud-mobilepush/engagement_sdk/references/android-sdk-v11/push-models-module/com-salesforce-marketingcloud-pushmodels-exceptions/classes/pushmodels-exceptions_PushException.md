---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea29bdc862085232d252bbb1e3817ac4cca389e6da37a6923b376c4380409359
title: PushException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-exceptions/classes/pushmodels-exceptions_PushException.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-exceptions_PushException.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cc459785dacdad14fbee0740ceff9715a108c2c924b3c76762b575d30ddcb34
products:
  - Marketing Cloud Engagement
---
# PushException

## Package

`com.salesforce.marketingcloud.pushmodels.exceptions`

## Description

Exception thrown when there is an error in the push module. This is the base exception for all push exceptions.

## Class Declaration

```kotlin
open class PushException(
    val errorCode: PushException.ErrorCode,
    val message: String? = null
) : Exception
```

## Constructors

### Primary Constructor

```kotlin
constructor(
    errorCode: PushException.ErrorCode,
    message: String? = null
)
```

**Parameters:**

- `errorCode` - The error code enum value indicating the type of push error
- `message` - Optional error message string (nullable, defaults to null)

## Properties

### errorCode

```kotlin
val errorCode: PushException.ErrorCode
```

The error code associated with this exception.

### message

```kotlin
open override val message: String?
```

The optional error message describing the exception.

## Methods

### toJson

```kotlin
fun toJson(): JSONObject
```

Returns the error message as a JSON object to be sent to the server.

**Returns:** A JSONObject representation of the error

## Nested Types

### ErrorCode

```kotlin
enum ErrorCode : Enum<PushException.ErrorCode>
```

Enum defining the various error codes for push exceptions.

#### Enum Values

- `UNKNOWN_ERROR` - Represents an unspecified or unknown error condition
- `INVALID_JSON` - Indicates a JSON parsing or validation error
- `INVALID_COMPRESSION` - Signifies an issue with data compression
- `MISSING_FIELD` - Denotes a required field is absent
- `UNSUPPORTED_TYPE` - Indicates an unsupported data or content type
- `BAD_MEDIA` - Represents an error related to media content

#### Properties

- `entries` - Returns an immutable list of all enum entries in declaration order (type: `EnumEntries<PushException.ErrorCode>`)

#### Methods

- `valueOf(value: String)` - Returns the enum constant matching the specified name (exact match required)
- `values()` - Returns an array of all constants in this enum type

## Inheritors

The following classes inherit from PushException:

- `InvalidJsonException`
- `InvalidCompressionException`
- `MissingFieldException`
- `UnsupportedWidgetException`
- `UnknownErrorException`
- `BadMediaException`

## Module Information

- Part of: Salesforce Marketing Cloud Unified SDK
- Module: Push Models Module v1.0.2
- SDK Version: 11.0.0
- Platform: androidJvm
