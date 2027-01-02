---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec4ca998a3aa442c5f3701c5af42962e6c346753c8a43ec672571b13fed2b58a
title: Generic Streaming Allocations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/reference/limits-generic.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/limits-generic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1bbb61931c68c0e39ce14c7ec233845aea2733bf337a57e1a8f95961f68ff15
products:
  - Salesforce Platform
---

# Generic Streaming Allocations

These default allocations apply to consumers of generic streaming.

|Description|Performance and Unlimited Editions|Enterprise Edition|Professional Edition|Free Orgs|
|-----------|----------------------------------|------------------|--------------------|---------|
|Maximum streaming channels per org|1,000|1,000|1,000|200|
|Maximum number of concurrent clients (subscribers) across all channels and for all event types|2,000|1,000|20|20|
|Maximum number of delivered event notifications within a 24-hour period, shared by all CometD clients, with Durable Generic Streaming (API version 37.0 and later)|1,000,000|200,000|100,000|10,000|
|Maximum number of delivered event notifications within a 24-hour period, shared by all CometD clients, with generic streaming (API version 36.0 and earlier)|100,000|100,000|100,000|10,000|

**note:** Free orgs include Developer Edition orgs and trial orgs (all editions), such as partner test and demo orgs created through the Environment Hub. Sandboxes get the same allocations as their associated production orgs.

If you exceed the default event delivery allocation, you receive this error: `403::Organization total events daily limit exceeded`. The error is returned in the Bayeux `/meta/connect` channel when a CometD subscriber first connects or in an existing subscriber connection. For more information, see [Streaming API Error Codes](https://developer.salesforce.com/docs/platform/api-streaming/using/streaming-error-codes.md). Generic event notifications that are generated after exceeding the allocation are stored in the event bus. You can retrieve stored event messages as long as they are within the retention window of 24 hours.

If you have scenarios that warrant an increase in the number of delivered event notifications within a 24-hour period, contact Salesforce.

**See Also**  


-   [Monitor PushTopic and Generic Event Usage with the REST API](https://developer.salesforce.com/docs/platform/api-streaming/using/using-streaming-api-monitoring-events-usage-api.md)

