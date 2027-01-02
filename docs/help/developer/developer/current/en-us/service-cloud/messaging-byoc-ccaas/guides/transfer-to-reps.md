---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b151b4af4530104c97ae7c0c53149257903dee3b483d244a25260535fc46cf25
title: Transfer Messaging Sessions to Reps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/transfer-to-reps.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/transfer-to-reps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbdc8ef0cc727befb1962e33cd2ea3a4e3f59a9ebcafae2d9dba6e80a48bbdab
products:
  - Digital Engagement
---
# Transfer Messaging Sessions to Reps

Configure this feature for Bring Your Own Channel for CCaaS to enable Messaging session transfers directly to reps. These instructions are for implementations with partner-owned routing (`ConversationChannelDefinition.routingOwner` is `Partner`).

When this feature is enabled, reps can select other reps as transfer destinations.

1. Implement your connector to listen for a routing request event that fires when a rep selects another rep from the Transfer Conversation destination list. The event provides the agent ID of the rep.
2. Perform the API calls in the order listed to handle routing for transferring a messaging end user to a rep.

   - Call the agentWork API (`POST /api/v1/agentWork`) to create an AgentWork record when the system identifies the rep that was requested to handle the work item.
   - After routing completes, call the routingResult API (`POST /api/v1/routingResult`) to notify Salesforce whether the conversation transfer succeeded or failed.

   **note:** Your system must process the routing request within 60 seconds. If not processed within that timeframe, Salesforce notes the transfer request as failed and prompts the rep to try transferring again. If your system can’t perform all the API calls within 60 seconds, call the routingResult API as successfully routed before calling the agentWork API.

**See Also**

- [Dynamically Control Messaging Actions](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/control-messaging-actions.md)
- _Salesforce Help_: [Transfer a Messaging Session](https://help.salesforce.com/s/articleView?id=service.livemessage_agent_transfer_session.htm)
- [Interaction Service API](https://developer.salesforce.com/docs/service/interaction-service-api/guide/get-started.html)
- _GitHub_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
