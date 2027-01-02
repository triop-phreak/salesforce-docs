---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f80be1a90e6e13d1fbe0666c9ee220248747ed39e298248c0c88cb3c24ef08ee
title: Logger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-logger.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-logger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d9cda3f89cdbce5f17d965ac783445553bdbe212ad9913362804aaf83d8ecbd
products:
  - Loyalty Management
---

# Logger

The `Logger` class provides a standardized way to log error, warning, or info messages. Trace the code execution and identify error or debug.

Use this signature to define the Logger class.


```java
public class Logger
```

## Log an Informational Message

Use the message parameter to log an informational message by using this resource and signature.

`info`


```java
public static func info(_ message: String)
```

## Log a Debug Message

Use the message parameter to log a debug message by using this resource and signature.

`debug(_:)`


```java
public static func debug(_ message: String)
```

## Log an Error Message

Use the message parameter to log an error message by using this resource and signature.

`error(_:)`


```java
public static func error(_ message: String)
```

## Log a Faulty Message

Use the message parameter to log a faulty message by using this resource and signature.

`fault(_:)`


```java
public static func fault(_ message: String)
```

