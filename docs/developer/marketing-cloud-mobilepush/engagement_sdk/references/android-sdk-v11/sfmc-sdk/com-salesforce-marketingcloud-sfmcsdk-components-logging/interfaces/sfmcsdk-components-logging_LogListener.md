---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc3bfc9363cf5fd074cc334de7ea74c25befbf186a054e482f0de85b2ae6f38d
title: LogListener Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-logging/interfaces/sfmcsdk-components-logging_LogListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-logging_LogListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8241b428739b32f1ac4f2f93b660c1f4fea0c1ccb23253b4c88ce759dc8d55a8
products:
  - Marketing Cloud Engagement
---
# LogListener Interface

## Package

```kotlin
com.salesforce.marketingcloud.sfmcsdk.components.logging
```

## Description

Interface for receiving log messages. Implement this interface to handle log messages in a custom way.

## Platform

**Target:** `androidJvm`

---

## Interface Definition

```kotlin
interface LogListener
```

---

## Functions

### out

```kotlin
abstract fun out(
    level: LogLevel,
    tag: String,
    message: String,
    throwable: Throwable?
)
```

Called when a log message is generated.

#### Parameters

| Parameter   | Type         | Description                                   |
| ----------- | ------------ | --------------------------------------------- |
| `level`     | `LogLevel`   | The severity level of the log message         |
| `tag`       | `String`     | A string identifier for the log source        |
| `message`   | `String`     | The log message content                       |
| `throwable` | `Throwable?` | An optional exception associated with the log |

---

## Inheritors

### AndroidLogger

```kotlin
open class AndroidLogger : LogListener
```

Default Android log listener that writes to LogCat. This is the default implementation used by the SDK.

---

## Usage Example

To implement a custom log listener:

```kotlin
class CustomLogListener : LogListener {
    override fun out(
        level: LogLevel,
        tag: String,
        message: String,
        throwable: Throwable?
    ) {
        // Custom logging implementation
        // e.g., write to file, send to remote server, etc.
    }
}
```
