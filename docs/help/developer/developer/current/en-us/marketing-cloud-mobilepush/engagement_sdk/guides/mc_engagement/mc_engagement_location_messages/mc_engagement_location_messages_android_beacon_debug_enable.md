---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7c8fb6312e3c3690f72f24b9d0276b8000dc881cbe1ef186ec0a9633a524247
title: Enable Beacon Debug Logging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_location_messages/mc_engagement_location_messages_android_beacon_debug_enable.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_android_beacon_debug_enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd5751b8fdb0ca8f6aeae7f7f77158f0d6c303d87f882debc9b771a1a375722f
products:
  - Marketing Cloud Engagement
---
# Enable Beacon Debug Logging

Proximity logging is disabled by default. You can enable it using [AltBeacon's](https://github.com/AltBeacon/android-beacon-library) `LogManager` class to troubleshoot beacon-related issues.

The following example shows how to enable debug logging for beacons using [`LogManager`](https://altbeacon.github.io/android-beacon-library/javadoc/org/altbeacon/beacon/logging/LogManager.html). The AltBeacon logger implementation in this example routes its logs through the Engagement [`MCLogListener`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-m-c-log-listener/index.html) interface.

```javascript
// Enable verbose logging from AltBeacon
// This is very noisy and should only be done when an issue occurs.
LogManager.setVerboseLoggingEnabled(true);

// Pipe AltBeacon's logs through the MarketingCloud MCLogListener interface.
// This will adhere to the log level set by MarketingCloudSdk.setLogLevel()
LogManager.setLogger(BeaconLogger())

// You can also implement your own AltBeacon Logger
LogManager.setLogger(object:Logger {})
```
