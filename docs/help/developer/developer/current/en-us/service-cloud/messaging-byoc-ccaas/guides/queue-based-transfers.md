---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 400ff17db7dcd9564602a51f31bb0cd50bf2819f799fafcc2940c756de1e25fe
title: Transfer Messaging Sessions to Omni-Channel Queues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/queue-based-transfers.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/queue-based-transfers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3803603b6f208da6859dd49dda669f53cbe35e43c4b8d50e09c8d4cc4aaf309
products:
  - Digital Engagement
---
# Transfer Messaging Sessions to Omni-Channel Queues

Transfer a Bring Your Own Channel for CCaaS Messaging session to a Salesforce queue so that a supervisor can see the transferred Messaging session waiting in the queue. These queue-based routing instructions are for implementations with partner-owned routing (`ConversationChannelDefinition.routingOwner` is `Partner`).

When this feature is enabled, all active Omni-Channel queues that are assigned to the Messaging channel appear in the Conversation component Contacts list for reps to select as transfer destinations.

1. Implement your connector to listen for a routing request event that fires when a rep selects a queue from the Transfer Conversation destination list. The event provides the queue ID of the Omni-Channel queue. The queue can be customer-configured.
2. Perform the API calls in the order listed to handle routing for transferring a messaging end user to an Omni-Channel queue.

   - Call the Route API (`POST /api/v1/route`) with `routingType` set to `Transfer`. Specify the `queueId` of the target queue provided by the routing request event.
     - If routing information is set in the Messaging channel as well as being passed using the `routingInfo` object in the Route API (`POST /api/v1/route`), the API takes precedence over the Omni-Channel Routing Messaging channel setting. If the `queueId` isn’t provided through the API call, the Omni-Channel Routing Messaging channel setting applies instead.
   - Call the agentWork API (`POST /api/v1/agentWork`) to create an AgentWork record when the system finds a potential rep in the queue to handle the work item.
   - After routing completes, call the routingResult API (`POST /api/v1/routingResult`) to notify Salesforce whether the conversation transfer succeeded or failed.

     **note:** Your system must process the routing request within 60 seconds. If not processed within that timeframe, Salesforce notes the transfer request as failed and prompts the rep to try transferring again. If your system can’t perform all the API calls within 60 seconds, call the routingResult API as successfully routed before calling the agentWork API.

**See Also**

- [Dynamically Control Messaging Actions](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/control-messaging-actions.md)
- _Salesforce Help_: [Route Service Cloud Messaging Sessions to Queues](https://help.salesforce.com/s/articleView?id=service.messaging_route_queues.htm)
- [Interaction Service API](https://developer.salesforce.com/docs/service/interaction-service-api/guide/get-started.html)
- _GitHub_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
