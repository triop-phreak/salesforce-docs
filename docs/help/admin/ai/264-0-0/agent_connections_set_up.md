---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52a0123346088fdc0852ee3bc5384544b38b8f431da744ceb2c741d704cc18c7
title: Set Up Connections in Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_connections_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_connections_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6adb8e59dce06750a8276abbf13b181e936e843d1af24531b4881dd4816a0cf3
description: To get started with deploying your agent to channels, add connections to it. Each connection includes behind-the-scenes instructions that help an agent reason and respond for one or more channels. Each connection contains adaptive response formats that help your agent structure responses and deliver multimedia content, such as images, buttons, links, and videos. You can find adaptive response formats and other settings, including the Omni-Channel flows that route conversations to and from an agent, in your connection settings.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Set Up Connections in Agentforce Builder

To get started with deploying your agent to channels, add connections to it. Each connection includes behind-the-scenes instructions that help an agent reason and respond for one or more channels. Each connection contains adaptive response formats that help your agent structure responses and deliver multimedia content, such as images, buttons, links, and videos. You can find adaptive response formats and other settings, including the Omni-Channel flows that route conversations to and from an agent, in your connection settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To build and manage agents: | Manage AI Agents AND [the required permissions for your agent type](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&type=5&language=en_US) |

Before you begin, create an agent and turn on the required features for your channels.

Currently, you can add the Messaging connection, Telephony, and Enhanced Chat v2 connection to Agentforce Service agents in the new Agentforce Builder.

1. From the App Launcher, enter Agent, and then select the **Agentforce Studio** app.
2. On the Agents tab, click the name of your agent.
3. On the Explorer panel, click ![Plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_builder_explorer_plus_icon.png). Then select **Add Connection**.
4. On the Add Connections window, select one or more connections. Then, click **Add to Agent**.
    
    You only see the connections available for your agent. For more information about each connection, see [Standard Agent Connection Reference](https://help.salesforce.com/s/articleView?id=ai.agent_surfaces_ref.htm&release=264.0.0&type=5 "Each connection gives your agent context about specific channels.").
5. To complete setup for a connection, select its name on the Explorer panel.

After you complete setup for a connection, you can test it by chatting with your agent on the connected channel.

- **[Manage Connection Instructions and Response Formats](https://help.salesforce.com/s/articleView?id=ai.agent_connection_instructions.htm&release=264.0.0&type=5)**  
    Guide how your agent reasons and responds on a specific channel with connection instructions and adaptive response formats. For example, tell the agent to ignore disclaimers in emails or to use a specific response format for certain messages.
- **[Manage Connection Inputs](https://help.salesforce.com/s/articleView?id=ai.agent_connections_set_up_inputs.htm&release=264.0.0&type=5)**  
    Connection inputs ensure consistency across agents that use the same connection. Connection inputs can’t be edited during a conversation, ensuring that the values are consistent throughout the agent's interaction. You can customize a specific agent’s connection inputs without impacting other agents.