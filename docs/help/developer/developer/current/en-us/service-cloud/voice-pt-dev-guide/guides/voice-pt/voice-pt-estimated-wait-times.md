---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ca6fc28fe7319845b890c5f0f45555f738a0bb60f3cefcd218a406a2ba9ac53
title: Configure Estimated Wait Times for Queues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-estimated-wait-times.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-estimated-wait-times.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b6c3b7f48d837e830ac924f0587be03d54e4c82f33f01cdf382e732853df1aa
products:
  - Service Cloud Voice
---

# Configure Estimated Wait Times for Queues

Reps can see estimated wait times for a given queue or skill before transferring a call.

Estimated wait times can be calculated by Salesforce or the telephony provider, depending on the routing type. By default, estimated wait times are calculated by Salesforce.

## Configure Salesforce to Calculate Estimated Wait Times

To calculate the estimated wait time when routing a call to a queue or skill, at least one call must be accepted within the past 10 minutes. If this criterion isn’t met, the estimated wait time field isn’t shown. For unified routing, Salesforce calculates estimated wait times exclusively.

To configure Salesforce to calculate estimated wait times:

-   Verify the `hasQueueWaitTime` field in the CapabilitiesResult object is set to false. This is the default value.
-   Verify the telephony provider queues are mapped to Salesforce queues.
-   When accepting a call, provide the telephony provider’s `queueId` value to the CallInfo object.
-   When accepting a call, optionally provide the telephony provider’s `queueTimestamp` and `queueName` value to the CallInfo object.

## Configure the Telephony Provider to Calculate Estimated Wait Times

To display estimated wait times using the telephony provider’s calculations, set the `hasQueueWaitTime` field in the CapabilitiesResult object to true.

Optionally include the `queueWaitTime` key in the Contact object that’s returned for getPhoneContacts. The `queueWaitTime` field represents the telephony provider’s queue wait time measured in seconds.

**note:** Vendor-provided queue wait time is not supported in Unified Routing. For unified routing, Salesforce calculates queue wait times exclusively and any vendor-provided queue wait time will be ignored.

For example,

```nolang
new Contact ({
  id: 'queueId1'
  type: Constants.CONTACT_TYPE.QUEUE,
  name: "Queue Name",  
  queue: 'queueId1',
  queueWaitTime: 240
})
```

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

-   [*Knowledge Article:* Estimated Wait Time Calculation When Routing Work with Omni-Channel](https://help.salesforce.com/s/articleView?id=003817179&type=1)
-   [*Salesforce Help:* Map Your Salesforce Queues to Telephony Provider Queues](https://help.salesforce.com/s/articleView?id=service.service_map_queues.htm&type=5)
-   [*Salesforce Help:* Make Smarter Routing Decisions by Checking Service Rep Availability](https://help.salesforce.com/s/articleView?id=service.omnichannel_check_availability_for_routing.htm&type=5)

