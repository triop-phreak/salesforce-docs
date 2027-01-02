---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da976327f15e231701780ac978c2418b794332125bca82bb2161ff1e5d82a9de
title: Enable Debug Logging for the Android SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-android/guides/android-logging.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-android/guide/android-logging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4958422d2c227c8942438783d6e7fa33e229875facec2848b9907cfe67fb9edb
products:
  - Service Cloud
---

# Enable Debug Logging for the Android SDK

SDK logs are disabled by default. To enable logging, you add a sink and then specify a log level.

Call [`addSink`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/utilities/logging/ServiceLogging.html#addSink(com.salesforce.android.service.common.utilities.logging.ServiceLoggingSink)>) to direct the debug logs to the specified sink. `LOG_CAT_SINK` directs all log messages to the Android logcat using the standard `Log.<level>` calls. Set the log level with [`setLogLevel`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/utilities/logging/ServiceLogging.html#setLogLevel(int)>). For example:

```java
ServiceLogging.addSink(ServiceLogging.LOG_CAT_SINK);
ServiceLogging.setLogLevel(ServiceLogging.LEVEL_TRACE);
```

To direct the logs somewhere other than logcat, implement your own [`ServiceLoggingSink`](https://forcedotcom.github.io/ServiceSDK-Android/releases/common/8.0.5/api/reference/com/salesforce/android/service/common/utilities/logging/ServiceLoggingSink.html).

To learn more about Android logging, see [Write and View Logs](https://developer.android.com/studio/debug/am-logcat.html).
