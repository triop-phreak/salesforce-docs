---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d36d6b51aac3067d47143f93bb8e2c184f8665eda7b0ae4e34716fe33a5957a
title: Enable Debug Logging for the iOS SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/logging.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/logging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da4997dc7cc55debb4c15ca1a63dd9e1dd665beffa94b818a48fd3f57431e8a1
products:
  - Service Cloud
---

# Enable Debug Logging for the iOS SDK

To configure the Service Chat SDK logs, set the `level` property on the `ServiceLogger` shared instance.

Use the [`shared`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceLogger.html#/c:objc(cs)SCServiceLogger(cpy)sharedLogger>) singleton on [`ServiceLogger`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceLogger.html) to adjust the [`level`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceLogger.html#/c:objc(cs)SCServiceLogger(py)level>).

In Swift:

```java
ServiceLogger.shared.level = .debug
```

In Objective-C:

```java
[SCServiceLogger sharedLogger].level = SCSLoggerLevelDebug;
```

The log level is specified using the `SCSLoggerLevel` enumerated type. It can be one of these values:

- `SCSLoggerLevelDebug` (`.debug` in Swift)
- `SCSLoggerLevelInfo` (`.info` in Swift)
- `SCSLoggerLevelError` (`.error` in Swift)—Default value
- `SCSLoggerLevelFault` (`.fault` in Swift)
- `SCSLoggerLevelOff` (`.off` in Swift)

By default, logs go to the console output. You can have logs go to a file using the [`filehandle`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceLogger.html#/c:objc(cs)SCServiceLogger(py)filehandle>) property.
