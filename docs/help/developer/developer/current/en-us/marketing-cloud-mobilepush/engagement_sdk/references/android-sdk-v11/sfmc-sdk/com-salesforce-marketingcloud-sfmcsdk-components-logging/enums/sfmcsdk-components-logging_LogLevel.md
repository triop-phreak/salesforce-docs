---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03046e006ee7ec40c141c76881d893ebc89c7b7227c2d9dd851e1abfca4dc5c8
title: LogLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-logging/enums/sfmcsdk-components-logging_LogLevel.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-logging_LogLevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dfbf9e3977d0375ff0dba188e5b8399d96a701cb77cb23d5b1ebe7f4fba910b
products:
  - Marketing Cloud Engagement
---
# LogLevel

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.logging`

**Type:** `enum class`

## Description

An enumeration defining log levels ordered from most to least permissive. Messages below the configured level are not logged.

> "Some Android specific logging levels removed to create parity with iOS."

## Enum Values

- **DEBUG** - Debug level - most verbose logging
- **WARN** - Warning level - for potential issues
- **ERROR** - Error level - for actual errors
- **NONE** - No logging

## Properties

### entries

```kotlin
val entries: EnumEntries<LogLevel>
```

Returns a representation of an immutable list of all enum entries, in the order they're declared.

## Functions

### valueOf

```kotlin
fun valueOf(value: String): LogLevel
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

### values

```kotlin
fun values(): Array<LogLevel>
```

Returns an array containing the constants of this enum type, in the order they're declared.
