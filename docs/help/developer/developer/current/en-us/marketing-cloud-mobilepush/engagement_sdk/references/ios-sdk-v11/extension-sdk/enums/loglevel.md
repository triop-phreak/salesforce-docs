---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88907337593551bec12be27b960a6a03021173aaf55c98c67837405e756e755b
title: LogLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/extension-sdk/enums/loglevel.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/loglevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 993cc1e621ec6d6dcdb0a420d386e669ade21981ce12626d72ee26375abb0cf7
products:
  - Marketing Cloud Engagement
---
# LogLevel

`Enumeration`

Represents different logging levels for the extension SDK

## Declaration

```swift
@objc(SFMCExtensionSdkLogLevel)
public enum LogLevel : Int

case debug

case warn

case error

case fault

case none
```

## Cases

### `debug`

Debug log level

```swift
case debug
```

---

### `warn`

Warning log level

```swift
case warn
```

---

### `error`

Error log level

```swift
case error
```

---

### `fault`

Fault log level

```swift
case fault
```

---

### `none`

Disabled log level

```swift
case none
```

---
