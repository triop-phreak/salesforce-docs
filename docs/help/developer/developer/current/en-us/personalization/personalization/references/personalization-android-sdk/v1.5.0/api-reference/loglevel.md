---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82f532594130157694de94460c4f6f9c6f5be1960a84bdb873ffd8696d420349
title: Annotation Type LogLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.0/api-reference/loglevel.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/loglevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1706cd322c3dc61c63c08e95a87411750d0462d3abe1f9a9ba207a4eeeb9937
products:
  - Salesforce Personalization
---
# Annotation Type LogLevel

Indicates the threshold level for logging in [`Evergage.setLogLevel(int)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#setloglevel).

```java
@Retention(value=SOURCE)
public @interface LogLevel
```

The initial default is `WARN` for debug/debuggable builds, and `OFF` otherwise.

Log messages at the threshold level and lower will be logged. For instance, if the threshold is `WARN`, messages at level `WARN` or `ERROR` will be logged.

Levels:

- `OFF`
- `ERROR`
- `WARN`
- `INFO`
- `DEBUG`
- `ALL`

## Fields

### OFF

```java
public static final int OFF
```

Disables all logging.

### ERROR

```java
public static final int ERROR
```

Indicates that an operation failed.

### WARN

```java
public static final int WARN
```

Indicates that something abnormal happened but the overall operation did not necessarily fail.

### INFO

```java
public static final int INFO
```

Provides detail about most operations.

### DEBUG

```java
public static final int DEBUG
```

Provides a high level of detail primarily intended for Marketing Cloud Personalization developers.

### ALL

```java
public static final int ALL
```

Enables all logging.

## See Also

- [Constant Field Values](https://developer.salesforce.com/docs/marketing/personalization/references/constant-field-values.md)
