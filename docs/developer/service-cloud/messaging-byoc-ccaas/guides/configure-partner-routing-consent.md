---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ee4b8067388a5d6fc83a2cbb521509a3f2e28b10c6874c6b2ff3bb221eb0c01
title: Configure Partner-Owned Routing and Consent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/configure-partner-routing-consent.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/configure-partner-routing-consent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceb9bbf40ff4f2199b1defb4fbac2bd8d240a99e6791a1abdcb118a2b08a7b8f
products:
  - Digital Engagement
---
# Configure Partner-Owned Routing and Consent

Routing and consent levels can be managed through the Salesforce system or the partner system. There are several possible scenarios.

- Manage routing and consent levels through Salesforce.
- Manage routing and consent levels through the partner system.
- Manage routing through the partner system and consent levels through Salesforce.

## Manage Routing and Consent Levels through Salesforce

To manage routing and consent levels through the Salesforce system:

1. Set `ConversationChannelDefinition.routingOwner` to `Salesforce`.
2. Set `ConversationChannelDefinition.consentOwner` to `Salesforce` and `ConversationChannelDefinition.supportsKeywords` to `true`. If `ConversationChannelDefinition.supportsKeywords` is `false`, only Implicit Opt-In consent is available for the Messaging channel.
3. After the admin installs the managed package and sets everything up, they can navigate to the Messaging Settings page in Salesforce Lightning to configure the routing and consent level details.

## Manage Routing and Consent Levels through the Partner System

To manage routing and consent levels through the partner system:

1. Set `ConversationChannelDefinition.routingOwner` to `Partner`.
2. Set `ConversationChannelDefinition.consentOwner` to `Partner` and `ConversationChannelDefinition.supportsKeywords` to `false`.
3. Perform the API calls in the order listed when the end user initiates a conversation:

   - Call the Interaction API (`POST /api/v1/interactions`) to create a conversation messaging session and a messagingEndUser record.
   - Call the Consent API (`PATCH /api/v1/consent`) and set the consent level (`consentStatus`) for the user. For example, “consentStatus” : “ExplicityOptedIn”.
   - Call the Route API (`POST /api/v1/route`) to generate a Pending Service Routing (PSR) record in Salesforce.
   - Call the AgentWork API (`POST /api/v1/agentWork`) to create an AgentWork record when the system finds a potential rep to handle the work item.
   - Call the Route API (`DELETE /api/v1/route`) to delete the Pending Service Routing (PSR) record. Only call this API if the PSR isn’t automatically deleted.

4. Perform the API calls in the order listed when the rep clicks on the transfer target. The RoutingRequested event is received through the custom platform event.

   - Call the RoutingResult api (`POST /api/v1/routingResult`). If the event is being routed to an external target outside the Salesforce org, set `externallyRouted` to `true` and end the flow. If the event is being managed through Omni-Channel routing, move on to the next step.
   - Call the Route API (`POST /api/v1/route`) and set `RoutingType` to `Transfer`.
   - Call the AgentWork API (`POST /api/v1/agentWork`) and set `RoutingType` to `Transfer`.

## Manage Routing through the Partner System and Consent Levels through Salesforce

To manage routing through the partner system and consent levels through Salesforce:

1. Set `ConversationChannelDefinition.routingOwner` to `Partner`.
2. Set `ConversationChannelDefinition.consentOwner` to `Salesforce` and `ConversationChannelDefinition.supportsKeywords` to `true`. If `ConversationChannelDefinition.supportsKeywords` is `false`, only Implicit Opt-In consent is available for the Messaging channel.
3. Perform the API calls in the order listed when the end user initiates a conversation:

   - Call the Interaction API (`POST /api/v1/interactions`) to create a conversation messaging session and a messagingEndUser record.
   - Call the Route API (`POST /api/v1/route`) to generate a Pending Service Routing (PSR) record in Salesforce.
   - Call the AgentWork API (`POST /api/v1/agentWork`) to create an AgentWork record when the system finds a potential rep to handle the work item.
   - Call the Route API (`DELETE /api/v1/route`) to delete the Pending Service Routing (PSR) record. Only call this API if the PSR isn’t automatically deleted.

4. Perform the API calls in the order listed when the rep clicks on the transfer target. The RoutingRequested event is received through the custom platform event.

   - Call the RoutingResult api (`POST /api/v1/routingResult`). If the event is being routed to an external target outside the Salesforce org, set `externallyRouted` to `true` and end the flow. If the event is being managed through Omni-Channel routing, move on to the next step.
   - Call the Route API (`POST /api/v1/route`) and set `RoutingType` to `Transfer`.
   - Call the AgentWork API (`POST /api/v1/agentWork`) and set `RoutingType` to `Transfer`.

5. After the admin installs the managed package and sets everything up, they can navigate to the Messaging Settings page in Salesforce Lightning to configure the consent level details.

**See Also**

- [Create the Conversation Channel Definition Record](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/create-conversationchanneldefinition-record.md)
- [Configure Consent Levels to Customize the Messaging Opt-In and Opt-Out Experience](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/configure-consent-levels.md)
- [Interaction Service API](https://developer.salesforce.com/docs/service/interaction-service-api/guide/get-started.html)
- _GitHub_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
- _Object Reference_: [messagingEndUser](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingenduser.htm)
- _Salesforce Help_: [Customize the Messaging Opt-In and Opt-Out Experience](https://help.salesforce.com/s/articleView?id=service.messaging_consent_status.htm)
- _Salesforce Help_: [Understand the Details of the Routing Lifecycle](https://help.salesforce.com/s/articleView?id=service.omnichannel_psr_lifecycle.htm)
