---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a897022a72a034daddf8403a6f6b84a7ed984096a18dad3839cb7ae89614f91
title: ErrorCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels-exceptions/enums/pushmodels-exceptions_PushException.ErrorCode.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels-exceptions_PushException.ErrorCode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee03fba54d150eb908327b2ed0250e31aebe8f37d398b79f95786d8df31d82e1
products:
  - Marketing Cloud Engagement
---
# ErrorCode

## Overview

An enumeration class representing error codes for push-related exceptions in the Salesforce Marketing Cloud Unified SDK.

**Module:** Push Models Module v1.0.2  
**Package:** com.salesforce.marketingcloud.pushmodels.exceptions  
**Parent Class:** PushException  
**Type:** Enum class extending `Enum<PushException.ErrorCode>`

---

## Enum Values

The ErrorCode enum defines the following error types:

| Enum Value            | Description                                          |
| --------------------- | ---------------------------------------------------- |
| `UNKNOWN_ERROR`       | Represents an unspecified or unknown error condition |
| `INVALID_JSON`        | Indicates the JSON data is malformed or invalid      |
| `INVALID_COMPRESSION` | Indicates issues with data compression format        |
| `MISSING_FIELD`       | Indicates a required field is absent from the data   |
| `UNSUPPORTED_TYPE`    | Indicates an unsupported data type was encountered   |
| `BAD_MEDIA`           | Indicates media content is invalid or corrupted      |

---

## Properties

### entries

```kotlin
val entries: EnumEntries<PushException.ErrorCode>
```

Returns an immutable list representation of all enum entries in declaration order.

---

## Functions

### valueOf

```kotlin
fun valueOf(value: String): PushException.ErrorCode
```

Returns the enum constant matching the specified name.

**Parameters:**

- `value: String` - The name of the enum constant to retrieve

**Returns:** The corresponding ErrorCode enum constant

**Note:** The string must exactly match an identifier used to declare an enum constant. Extraneous whitespace is not permitted.

---

### values

```kotlin
fun values(): Array<PushException.ErrorCode>
```

Returns an array containing all enum constants in declaration order.

**Returns:** Array of all ErrorCode enum constants
