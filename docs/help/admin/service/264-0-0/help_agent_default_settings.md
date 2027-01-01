---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 933ea090f81e388d9249dfd58d1be0dd8aa69186180f847fee888cdcf96995a2
title: Customize Escalations from a Help Agent to a Service Rep
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_default_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_default_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27d76cb5f5f958a312575d68ac5d2a3b6e6ee07302ff5a14e447327668309318
description: While the Help Agent comes with default configurations designed to support common service workflows out of the box, you can tailor these settings to better align with your specific business requirements. To customize out-of-the-box solutions or create your own, use Agentforce Builder and agent assets, including subagents, actions, filters, and variables.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Customize Escalations from a Help Agent to a Service Rep

While the Help Agent comes with default configurations designed to support common service workflows out of the box, you can tailor these settings to better align with your specific business requirements. To customize out-of-the-box solutions or create your own, use Agentforce Builder and agent assets, including subagents, actions, filters, and variables.

## Adapt Escalation Instructions and Actions Based on Your Business Needs

To control what happens before the attempt to escalate the conversation, edit the Escalation with Feedback subagent in the Agentforce Builder. You can update the subagent's instructions and associated actions to match your company's communication policies.

For example, here are some sample cases where you might customize the instructions or actions.

- **Check for rep availability before escalating.** Verify that a service rep is available before initiating an escalation. Note that under resolution-based billing, conversations that do not attempt to escalate are billed.
- **Collect additional data for support cases.** When escalation fails, the default fallback behavior is to offer to create a support case. If your company requires specific information, such as an order number, subscription ID, or product SKU, update the subagent's instructions to prompt the customer for this information before the case is created. This process ensures that the service rep receives all necessary context in the ticket from the start.
- **Apply brand-specific tone and language.** You may want the escalation messages to reflect your company's unique brand and voice. For example, a luxury retail brand might prefer a formal, concierge-style tone ("Our stylists are fully booked. Can we open a priority ticket for you?") rather than the standard system-generated response ("I'm sorry, I wasn't able to connect you with a live agent.").
- **Add mandatory disclaimers.** If your industry (such as financial services or healthcare) requires specific legal or privacy disclosures, you can embed them in the escalation instructions. You can instruct the agent to share a required compliance message before they transfer a conversation to a service rep.
- **Manage customer expectations.** If longer wait times happen during certain times of the day, update the fallback instructions to be more informative. Instead of a generic failure message, configure the agent to say, "Our team is experiencing a higher-than-usual volume. Would you like to stay on the line? Or should I open a support case for you instead?"

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)

Tip To change how your agent reasons and responds on a specific channel, modify the connection in Agentforce Builder.

## Customize How to Transfer Escalated Conversations

To change how conversations are routed during an escalation, modify a copy of the escalation Omni-Channel flow in Flow Builder. For example, you can customize the flow to route conversations based on customer priority.

Here's a default escalation flow for a Messaging channel.

![Flow Builder showing the default Quick\_Agentforce\_Service\_Agent Outbound Messaging Flow with steps: Omni-Channel Flow Start, Lookup Queue by Name, Check Availability for Routing, Are Reps Available decision, Route to Queue or End](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_escalation_flow_definition.png)

For more information, see [Advanced Routing with Omni-Channel Flows](https://help.salesforce.com/s/articleView?id=service.omnichannel_flows.htm&language=en_US&type=5).

#### See Also

- [Manage Connection Instructions and Response Formats](https://help.salesforce.com/s/articleView?id=ai.agent_connection_instructions.htm&type=5&language=en_US)
- [View and Edit a Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_edit.htm&type=5&language=en_US)
- [Configure Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_configure.htm&language=en_US)