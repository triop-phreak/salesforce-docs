---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39cf05d2c8df5f0f4802c13b19b2b16ae18e8a7312ff866945acd4a68c19a17c
title: Manage Connection Instructions and Response Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_connection_instructions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_connection_instructions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88222c566d5ffe9052c41da69dcfd0538ac04b8ab602149686ca58aebb22b869
description: Guide how your agent reasons and responds on a specific channel with connection instructions and adaptive response formats. For example, tell the agent to ignore disclaimers in emails or to use a specific response format for certain messages.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage Connection Instructions and Response Formats

Guide how your agent reasons and responds on a specific channel with connection instructions and adaptive response formats. For example, tell the agent to ignore disclaimers in emails or to use a specific response format for certain messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To manage connection settings: | Manage AI Agents AND [the required permissions for your agent type](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&type=5&language=en_US) |

A connection has two instruction sections, Reasoning Instructions and System Instructions. The agent resolves agent-level instructions, subagent system instructions, and then connection system instructions. Afterwards, it decides which adaptive response format to use and resolves subagent and connection reasoning instructions.

Connection reasoning instructions are available for the Marketing Email, Messaging, and Service Email. Connection system instructions are available for the Enhanced Chat v2, Marketing Email, Messaging, Service Email, and Telephony connections. Creating and customizing response formats is available for the Enhanced Chat v2 and Messaging connections.

1. From the App Launcher, enter Agent, and then select **Agentforce Studio**.
2. On the Agents tab, click the name of your agent.
3. In the Explorer panel, click the connection's name.
4. In the Reasoning Instructions section, review and customize the connection's default instructions. You can use natural language and references to adaptive response formats, variables, and connection inputs.
5. In the System Instructions section, enter instructions that the agent must follow on this connection. You can use natural language and references to variables.
6. To add an adaptive response format, click **Add response format** and then select the format that you want to add.
7. To create and add an adaptive response format on the Messaging connection, click **Add response format** and then select **New response format**. To customize an adaptive response format, click its name in the Explorer panel.
    
    For more information, see [Create a Custom Response Format for Enhanced Chat v2](https://help.salesforce.com/s/articleView?id=ai.agent_enhanced_chat_v2_custom_response_format.htm&release=264.0.0&type=5 "To reference a Lightning web component (LWC) throughout your agent’s instructions and reasoning actions, create a response format for it.") or [Create a Custom Response Format for Messaging](https://help.salesforce.com/s/articleView?id=ai.agent_messaging_custom_response_format.htm&release=264.0.0&type=5 "To reference a custom messaging component throughout your agent’s instructions and reasoning actions, create a response format for it.").
8. To test connection instructions and adaptive response formats, chat with the agent on a connected channel.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

This Agent Script includes system instructions that tell the agent to follow specific rules about response length and customer verification. The reasoning instructions tell the agent which response format to use.

```
additional_system_instructions: ->
        | Always make sure that responses are 3 sentences or less.
        | Always confirm the customer's identity.
        if @variables.VerifiedCustomerId:
            | You are allowed to discuss account details.
        else:
            | Do not discuss account details.
    reasoning:
            instructions: |
                Use {!@response_actions.messaging_choices} for questions
```

#### See Also

- [Standard Agent Connection Reference](https://help.salesforce.com/s/articleView?id=ai.agent_surfaces_ref.htm&release=264.0.0&type=5 "Each connection gives your agent context about specific channels.")
- [Standard Adaptive Response Format Reference](https://help.salesforce.com/s/articleView?id=ai.agent_response_ref.htm&release=264.0.0&type=5 "Standard adaptive response formats are included with standard connections and are built to work with specific channels, interfaces, or apps.")
- [Building Agents in Canvas View](https://help.salesforce.com/s/articleView?id=ai.agent_canvas.htm&release=264.0.0&type=5 "Get to know the features of Agentforce Builder’s Canvas view that help you build powerful and reliable agents with Agent Script.")