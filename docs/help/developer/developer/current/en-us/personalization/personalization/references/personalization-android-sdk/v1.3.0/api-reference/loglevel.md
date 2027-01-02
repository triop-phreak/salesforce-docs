---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 586513f85e8253e8f0a4849ec07a0382e8d8f5f6b77fdcec5ce08cf53b7b29e2
title: Annotation Type LogLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.0/api-reference/loglevel.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/loglevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e0c4d64dd915b1d6556fc862fa9ec2f23e940c428cb98ee405586eeeff10a96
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
