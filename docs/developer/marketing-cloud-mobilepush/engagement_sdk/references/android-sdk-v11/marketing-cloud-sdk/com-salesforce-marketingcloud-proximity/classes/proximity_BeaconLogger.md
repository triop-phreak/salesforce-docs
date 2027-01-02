---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1121ae14736de9eb6a63d13fd18cba52369cf34d72bae7c60bef629799569de
title: BeaconLogger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-proximity/classes/proximity_BeaconLogger.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/proximity_BeaconLogger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0aa44fc21efe0609066c664ba1c96b69d6d145c91d990e68f5aee5e21087a7dd
products:
  - Marketing Cloud Engagement
---
# BeaconLogger

**Package:** `com.salesforce.marketingcloud.proximity`

**SDK Version:** 11.0.0

**Platform:** Android JVM

## Overview

`BeaconLogger` is a class that extends the `Logger` interface, providing logging functionality for beacon-related operations in the Salesforce Marketing Cloud SDK.

## Class Declaration

```kotlin
class BeaconLogger : Logger
```

## Constructors

### BeaconLogger()

```kotlin
constructor()
```

Default constructor for creating a BeaconLogger instance.

## Methods

### Debug Logging

#### d(tag, message, objects)

```kotlin
open fun d(
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs a debug message with the specified tag and message format.

**Parameters:**

- `tag`: String - The tag for the log entry
- `message`: String - The message to log
- `objects`: Array<Any> - Variable arguments for message formatting

#### d(throwable, tag, message, objects)

```kotlin
open fun d(
    throwable: Throwable,
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs a debug message with an associated throwable.

**Parameters:**

- `throwable`: Throwable - The exception or error to log
- `tag`: String - The tag for the log entry
- `message`: String - The message to log
- `objects`: Array<Any> - Variable arguments for message formatting

### Error Logging

#### e(tag, message, objects)

```kotlin
open fun e(
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs an error message.

**Parameters:**

- `tag`: String - The tag for the log entry
- `message`: String - The error message
- `objects`: Array<Any> - Variable arguments for message formatting

#### e(throwable, tag, message, objects)

```kotlin
open fun e(
    throwable: Throwable,
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs an error message with an associated throwable.

**Parameters:**

- `throwable`: Throwable - The exception or error
- `tag`: String - The tag for the log entry
- `message`: String - The error message
- `objects`: Array<Any> - Variable arguments for message formatting

### Info Logging

#### i(tag, message, objects)

```kotlin
open fun i(
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs an informational message.

**Parameters:**

- `tag`: String - The tag for the log entry
- `message`: String - The info message
- `objects`: Array<Any> - Variable arguments for message formatting

#### i(throwable, tag, message, objects)

```kotlin
open fun i(
    throwable: Throwable,
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs an informational message with an associated throwable.

**Parameters:**

- `throwable`: Throwable - The exception or error
- `tag`: String - The tag for the log entry
- `message`: String - The info message
- `objects`: Array<Any> - Variable arguments for message formatting

### Verbose Logging

#### v(tag, message, objects)

```kotlin
open fun v(
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs a verbose message.

**Parameters:**

- `tag`: String - The tag for the log entry
- `message`: String - The verbose message
- `objects`: Array<Any> - Variable arguments for message formatting

#### v(throwable, tag, message, objects)

```kotlin
open fun v(
    throwable: Throwable,
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs a verbose message with an associated throwable.

**Parameters:**

- `throwable`: Throwable - The exception or error
- `tag`: String - The tag for the log entry
- `message`: String - The verbose message
- `objects`: Array<Any> - Variable arguments for message formatting

### Warning Logging

#### w(tag, message, objects)

```kotlin
open fun w(
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs a warning message.

**Parameters:**

- `tag`: String - The tag for the log entry
- `message`: String - The warning message
- `objects`: Array<Any> - Variable arguments for message formatting

#### w(throwable, tag, message, objects)

```kotlin
open fun w(
    throwable: Throwable,
    tag: String,
    message: String,
    objects: Array<Any>
)
```

Logs a warning message with an associated throwable.

**Parameters:**

- `throwable`: Throwable - The exception or error
- `tag`: String - The tag for the log entry
- `message`: String - The warning message
- `objects`: Array<Any> - Variable arguments for message formatting
