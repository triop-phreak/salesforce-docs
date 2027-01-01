---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac96139768b60a99dab2781bb5c962199c6b264428bd612dac6c47bb8a687a51
title: Connect a Service Agent to Enhanced Messaging Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/service_agent_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.service_agent_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 131f4ad4fd3a2fcdb0c5facdb40b552ff742c9dc1b1dc665ec40c8730224ec67
description: Route conversations to a Service agent with enhanced messaging channels, including Partner Messaging.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Connect a Service Agent to Enhanced Messaging Channels

Route conversations to a Service agent with enhanced messaging channels, including Partner Messaging.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required
                add-on licenses vary by agent type.</a>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>This article applies to: Agentforce Service agents</p>
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/resources-global/_corporate/images/crossmark.png" alt="Cross mark"></span>This article doesn't apply to: Agentforce Employee agents</p>
              <p style="margin-bottom:0;">To learn about channel support for other agent types, see the documentation for
                that type.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d26329e101">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26329e104">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26329e101 ">To build and manage Service Agents:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d26329e104 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_warning.png)

Warning Make sure that the routing procedures don’t simultaneously route conversations to a service rep and an AI agent. For more information, see [_Knowledge Article_: Messaging Session Stuck in Waiting or Inactive Status When a Bot and an Agent Are Engaged](https://www.google.com/url?q=https://help.salesforce.com/s/articleView?id%3D004518025%26type%3D1%26language%3Den_US&sa=D&source=docs&ust=1741369183913264&usg=AOvVaw2NlhM_DYxhX715qEmS7vCn&language=en_US).

Before you begin, [create an enhanced Messaging channel](https://help.salesforce.com/s/articleView?id=service.livemessage_intro.htm&language=en_US).

1. [Add the Messaging connection](https://help.salesforce.com/s/articleView?id=ai.agent_connections_set_up.htm&release=264.0.0&type=5 "To get started with deploying your agent to channels, add connections to it. Each connection includes behind-the-scenes instructions that help an agent reason and respond for one or more channels. Each connection contains adaptive response formats that help your agent structure responses and deliver multimedia content, such as images, buttons, links, and videos. You can find adaptive response formats and other settings, including the Omni-Channel flows that route conversations to and from an agent, in your connection settings.") to your agent.
2. [Create an inbound Omni-Channel flow and connect it to your messaging channel](https://help.salesforce.com/s/articleView?id=service.messaging_routing_flows.htm&language=en_US). Or [route inbound messages directly to your agent](https://help.salesforce.com/s/articleView?id=service.messaging_route_to_agentforce.htm&language=en_US).
    
    If you're using an inbound Omni-Channel flow, enter these field values for the Route Work action.
    
    - Record ID: The recordID variable that you created.
    - Service Channel: Messaging
    - Route To: Select the Agentforce Service Agent type, and then select your agent's name. If your agent type and name don’t appear, activate your agent, refresh Flow Builder, and try again.
    - A messaging queue. When your inbound Omni-Channel flow can't route conversations to your agent, it sends the conversation to this queue.
    
    You can connect your agent to multiple inbound Omni-Channel flows, but an inbound flow can be connected to only one agent.
3. Open your agent in Agentforce Builder. Save and commit your agent and then select the Messaging connection. Confirm that your inbound Omni-Channel flow appears in the Inbound Routing section of the canvas. If a flow doesn’t appear, activate the flow and refresh the builder.
4. Open your agent in the legacy Agentforce Builder. On the Connections panel, confirm that your inbound Omni-Channel flow appears in the Inbound Routing section of the Messaging connection. If a flow doesn’t appear, activate the flow and refresh the builder.
5. When you're ready, activate your agent.

If you don’t have one already, [create and activate an escalation flow](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&release=264.0.0&type=5 "When an agent encounters conversations that it can’t resolve, it uses the Escalation subagent to escalate the conversation. In the new Agentforce Builder, you can also run the Escalation subagent using the escalate utility function in Agent Script. Escalation and transferring works differently depending on the agent type and channel. You can customize the experience that customers receive when transferring isn’t possible."). Then add the escalation flow and an escalation message to your agent.

#### See Also

- [Standard Agent Connection Reference](https://help.salesforce.com/s/articleView?id=ai.agent_surfaces_ref.htm&release=264.0.0&type=5 "Each connection gives your agent context about specific channels.")