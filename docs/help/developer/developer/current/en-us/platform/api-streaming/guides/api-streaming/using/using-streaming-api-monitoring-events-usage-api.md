---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61bc2ccbe9528a60cd9b7a988f35456c84ea4dfe273b29715fbf18bff5dcac6d
title: Monitor PushTopic and Generic Event Usage with the REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/using-streaming-api-monitoring-events-usage-api.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/using-streaming-api-monitoring-events-usage-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28d0a25b941bff946184349e720b44df6342768a3f0ac61c2fa1af67d0c08237
products:
  - Salesforce Platform
---

# Monitor PushTopic and Generic Event Usage with the REST API

Use the REST API `limits` resource to obtain usage information for Streaming API (API version 36.0 and earlier) and Durable Streaming API (API version 37.0 and later).

The usage information that the `limits` resource returns includes:

| Limit Label                           | Description                                                                                               | API Version      |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------- |
| DailyDurableGenericStreamingApiEvents | Generic events notifications delivered in the past 24 hours to all CometD clients for Durable Streaming   | 37.0 and later   |
| DailyDurableStreamingApiEvents        | PushTopic event notifications delivered in the past 24 hours to all CometD clients for Durable Streaming  | 37.0 and later   |
| DurableStreamingApiConcurrentClients  | Concurrent CometD clients (subscribers) across all channels and for all event types for Durable Streaming | 37.0 and later   |
| DailyGenericStreamingApiEvents        | Generic events notifications delivered in the past 24 hours to all CometD clients                         | 36.0 and earlier |
| DailyStreamingApiEvents               | PushTopic event notifications delivered in the past 24 hours to all CometD clients                        | 36.0 and earlier |
| StreamingApiConcurrentClients         | Concurrent CometD clients (subscribers) across all channels and for all event types                       | 36.0 and earlier |

**REST API Endpoint**

```nolang
/vXX.X/limits/
```

For more information, see [Limits](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm) and [List Organization Limits](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_limits.htm) in the [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_what_is_rest_api.htm).
