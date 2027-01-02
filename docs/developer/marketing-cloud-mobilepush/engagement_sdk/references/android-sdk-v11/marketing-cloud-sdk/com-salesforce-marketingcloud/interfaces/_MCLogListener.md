---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97b6b030590ec7f813a41571f81dc98f0449f694b178f4029f62411b6e4757f4
title: MCLogListener
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud/interfaces/_MCLogListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/_MCLogListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49ef2689bdc2f1b99f7a1f9431ea6ce9641f2d92b0c83060e57da3b9f3cea390
products:
  - Marketing Cloud Engagement
---
# MCLogListener

**Package:** com.salesforce.marketingcloud  
**SDK Version:** 11.0.0

## Overview

Interface for handling log output in the Salesforce Marketing Cloud Unified SDK.

## Interface Declaration

```kotlin
interface MCLogListener
```

## Inheritors

- AndroidLogListener

## Nested Types

### AndroidLogListener

```kotlin
open class AndroidLogListener : MCLogListener
```

Implementation of `MCLogListener` for Android logging.

### Companion

```kotlin
object Companion
```

Companion object for the interface.

The companion object defines these log level constants. Each one is a `const val` of type `Int`.

| Constant  | Description                                    |
| --------- | ---------------------------------------------- |
| `DEBUG`   | Log level constant for debug messages.         |
| `ERROR`   | Log level constant for error messages.         |
| `INFO`    | Log level constant for informational messages. |
| `VERBOSE` | Log level constant for verbose messages.       |
| `WARN`    | Log level constant for warning messages.       |

### LogLevel

```kotlin
annotation class LogLevel
```

Annotation class defining log levels.

## Methods

### out

```kotlin
abstract fun out(
    level: Int,
    tag: String,
    message: String,
    throwable: Throwable?
)
```

Outputs a log message.

**Parameters:**

- `level` - The log level (Int)
- `tag` - The log tag identifier (String)
- `message` - The log message content (String)
- `throwable` - Optional throwable/exception (Throwable?)

**Returns:** Unit (void)
