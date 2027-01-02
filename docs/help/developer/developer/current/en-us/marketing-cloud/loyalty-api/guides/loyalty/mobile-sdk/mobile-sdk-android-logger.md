---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70670b0abb7222c3303f4af40ec8435ae705d8290af7bf6fdd7bdef650964a32
title: Logger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-android-logger.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-logger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3bbdb902356fbc4d5fb5d711a87f0d12e85ce78f65b64c8731cb600bae7c8a9
products:
  - Loyalty Management
---

# Logger

The `Logger` class provides a standardized way to save debug, verbose, info, or error log messages.

Use this signature to define the Logger class.


```kotlin
object Logger
```

## Log a Debug Message

Use the `message` and `tag` parameters to log an informational message by using this code.

`final Unit d(String tag, String message)`

## Log an Error Message

Use the `message` parameter to log an error message by using this code.

`final Unit e(String tag, String message, Throwable throwable)`

## Log an Information Message

Use the `message` parameter to add an information log by using this code.

`final Unit i(String tag, String message)`

## Add a Verbose Log

Use the `message` parameter to log a verbose message by using this code.

`final Unit v(String tag, String message)`

