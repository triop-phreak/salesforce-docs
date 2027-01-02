---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bfce914122f41a7c37c40b6d5595f9a2412501fd8571c1b2d6ee02bf1bebbc3
title: Parallel Subscription Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-ps-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-ps-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26a57e5382a698330aa53191a63d6cc7e5da976557c9fa052cc0b99e49721acb
products:
  - Salesforce Platform
---

# Parallel Subscription Limits

Check out the limits for parallel subscriptions. These limits are enforced when you save the parallel subscription configurations using PlatformEventSubscriberConfig in Tooling API or Metadata API.

|Limit|Value|
|-----|-----|
|Maximum number of parallel subscriptions (partitions) that you can configure for one Apex trigger|10|
|Maximum number of Apex triggers that you can configure for parallel subscriptions|5|

You can monitor how many Apex triggers are configured for parallel subscriptions by using the REST limits resources and checking for the PlatformEventTriggersWithParallelProcessing value.

This example shows a portion of the output of the REST limits resource that lists the maximum value and usage for the maximum number of Apex triggers that can be configured for parallel subscriptions.

```nolang
"PlatformEventTriggersWithParallelProcessing": {
        "Max": 5,
        "Remaining": 2
}

```

**See Also**  


-   [*REST API Developer Guide*: Limits](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm)
-   [*REST API Developer Guide*: List Org Limits](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_limits.htm)

