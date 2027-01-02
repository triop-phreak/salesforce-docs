---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e8679b3bfe775dcdd5f165a62bc2b67cf86bea1f3ff904cb1bb6c49c7f835ae
title: Check the Log Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_push_display_log_check.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_push_display_log_check.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 651897e342eb2b74386334b96c9ddb46ff0164b6e8f9e25e141a57da065c12bd
products:
  - Marketing Cloud Engagement
---
# Check the Log Output

The SDK uses extensive internal logging to record actions it performs for informational and diagnostic purposes. General logging is always enabled. The SDK also writes error and fault-level logs when certain conditions occur. Add this code to your app to enable logging.


**SDK v8+**


```swift
// Turn on logging by selecting the logLevel (debug, warn or error). Debugging is not recommended for production apps.
SFMCSdk.setLogger(logLevel: .debug)
```


**SDK v7**


```swift
// turn on logging for debugging.  Not recommended for production apps.
// Set to true to enable logging while debugging
MarketingCloudSDK.sharedInstance().sfmc_setDebugLoggingEnabled(true)
```



You can also enable logging with `CustomLogOutputter`, as shown in this example.

```swift
class CustomLogOutputter: LogOutputter {
    override func out(level: LogLevel, subsystem: String, category: LoggerCategory, message: String) {
        // custom log outputting code
    }
}

// Then set the log level and custom log outputter
SFMCSdk.setLogger(logLevel: .debug, logOutputter: CustomLogOutputter())
```

## Standard Log Output

Alternatively, you can enable logging with a standard log output and a log filter, as shown in this example.

```swift
SFMCSdk.setLogger(logLevel: .debug, logOutputter: LogOutputter(), filters: [.module, .identity])
```

To clear previously set filtering options, use this code.

```swift
SFMCSdk.clearLoggerFilters()
```

To query the state of debug-level logging, use this code.

```swift
let enabled = MarketingCloudSDK.sharedInstance().sfmc_getDebugLoggingEnabled()
```

The SDK sends all logging output to Apple’s unified logging system. Review this information on the **Devices and Simulators** window in Xcode, or in the macOS Console app. If SDK debug logging is enabled, the SDK uses the `OS_LOG_TYPE_DEBUG` value.

Disable logging before you submit a release build to the App Store.

## See Also

- _Apple Developers_: [Logging](https://developer.apple.com/documentation/os/logging?language=objc)
