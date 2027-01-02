---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad03270b51cca4c3ecdf9f3d28adb5128277ef2a1587fb2882546e9fa5dc09f8
title: External Routing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-external-routing.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-external-routing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49e83fb4a2e2db2dc11e71f37bd95080711678a9347c45cd23700020c9052a38
products:
  - Service Cloud Voice
---

# External Routing

While Salesforce Voice uses Omni-Channel routing capabilities, in a partner telephony integration Salesforce typically handles the creation of AgentWork records for voice calls based on call events sent by the partner.

For external routing of voice calls, the partner system identifies the rep to route the call to. The partner sends a call started event for that particular rep. If needed, the partner reroutes the call to another rep.

Partners can also route calls by using an Omni-Channel flow and handling routing through their partner system. Flows can route directly to a rep or to a Salesforce Queue. For more information, see [Omni-Channel Flow for Salesforce Voice with Partner Telephony](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-flow.md).

The standard Omni-Channel External Routing flow, where the partner explicitly creates the AgentWork record using the PendingServiceRouting (PSR), applies primarily to non-voice channels or specific advanced unified routing configurations. To implement external routing for non-voice channels, refer to Omni-Channel documentation. For detailed guidance on implementing External Routing for non-voice channels using Omni-Channel, see the [External Routing for Omni-Channel](https://developer.salesforce.com/docs/atlas.en-us.omni_channel_dev.meta/omni_channel_dev/omnichannel_external_routing.htm) section in the Omni-Channel Developer Guide.

To learn more about the PendingServiceRouting (PSR), see [The Routing Lifecycle](https://help.salesforce.com/articleView?id=service.omnichannel_psr_lifecycle.htm&type=5) in Salesforce Help.

**See Also**

- [_Salesforce Help:_ The Routing Lifecycle](https://help.salesforce.com/articleView?id=service.omnichannel_psr_lifecycle.htm&type=5)
