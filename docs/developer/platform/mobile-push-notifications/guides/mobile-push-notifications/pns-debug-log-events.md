---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f3b27e7d5202234b7a9baccc41fb3c74ba9834162a984f3fb40636c351be945
title: Debug Log Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-debug-log-events.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-debug-log-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec9f74cdc9cf279f9ae28649d7ca20c01def54a79262a039eb009613523b4dba
products:
  - Mobile App
---

# Debug Log Events

The mobile push notification service logs events that are useful to understand when you are monitoring an Apex debug log.

## Events

The following events are supported:

- `PUSH_NOTIFICATION_INVALID_APP`
- `PUSH_NOTIFICATION_INVALID_CERTIFICATE`
- `PUSH_NOTIFICATION_INVALID_NOTIFICATION`
- `PUSH_NOTIFICATION_NO_DEVICES`
- `PUSH_NOTIFICATION_NOT_ENABLED`
- `PUSH_NOTIFICATION_SENT`

For more information on these events, log levels and categories, and how to use the Developer Console or monitor a debug log, see the [Apex Code Developer's Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/code_setting_debug_log_levels.htm).
