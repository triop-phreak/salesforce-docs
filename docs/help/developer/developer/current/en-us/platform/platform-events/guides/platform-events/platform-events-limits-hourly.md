---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e40640c83d6b5a3c90cb7659fedd22cc2ad77d97e90210f4bdc62a66bd8a5858
title: Monitor Hourly Event Delivery Usage with REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-limits-hourly.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-limits-hourly.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da366dad8372d8a0392d8b65664df6f2039e9a123c85a2898051ce405ba035a3
products:
  - Salesforce Platform
---

# Monitor Hourly Event Delivery Usage with REST API

Get the hourly delivery usage by periodically retrieving the daily event delivery usage using REST API.

To monitor your org’s high-volume platform event and change event delivery hourly usage, make a REST API call to the limits resource every hour. The difference between the results obtained in the last 2 hours shows how many events were delivered in the last hour.

For example, you make a call at 12:00 PM and see that you have 40,000 events remaining. Then you run the same call at 1:00 PM and see that you have 38,500 events remaining. The returned responses indicate that 1,500 events were delivered to your API subscribers between 12:00 PM and 1:00 PM.

These results are examples of the responses that a GET request to the `/services/data/v`66.0`/limits` URI returns.

```nolang
First call result:
{
...  
  "DailyDeliveredPlatformEvents" : {
    "Max" : 50000,
    "Remaining" : 40000
  },

...
}
 
Second call result:
{
...  
  "DailyDeliveredPlatformEvents" : {
    "Max" : 50000,
    "Remaining" : 38500
  },

...
}

```

**See Also**  


-   [*REST API Developer Guide*: Limits](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm)
-   [*REST API Developer Guide*: List Org Limits](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_limits.htm)

