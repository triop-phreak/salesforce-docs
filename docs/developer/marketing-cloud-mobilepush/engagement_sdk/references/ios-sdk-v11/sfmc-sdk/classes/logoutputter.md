---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34f164941f22bcae52ebe4992bc74545cfa6b605ee28bdfe64fa8b7188ecd9a4
title: LogOutputter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/classes/logoutputter.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/logoutputter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fbd48b62026be24dbb6a828bdcc49e52fdf914086d166e4baad0664ee570df6
products:
  - Marketing Cloud Engagement
---
# LogOutputter

`Class`

Defines how the SDK outputs logs. To send logs to a custom destination, subclass `LogOutputter`, override `out(level:subsystem:category:message:)`, and pass the instance to `SFMCSdk.setLogger(logLevel:logOutputter:)`.

## Declaration

```swift
@objc(SFMCSdkLogOutputter)
open class LogOutputter : NSObject

@objc
open func out(level: LogLevel, subsystem: String, category: LoggerCategory, message: String)
```

## Methods

### `out(level:subsystem:category:message:)`

Captures logs using the native unified logging system (log level must be defined as OSLogType)

```swift
@objc
open func out(level: LogLevel, subsystem: String, category: LoggerCategory, message: String)
```

**Parameters:**

- `level`: `LogLevel` instance to define log level detail.
- `subsystem`: Identifies a specific subsystem of the app.
- `category`: System-defined category.
- `message`: The message to log.

---
