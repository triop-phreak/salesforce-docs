---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c887dde3d5468c12866939ed229fdf994c2f2aca886ed6b835b6eb6e36da31f
title: Create a Custom Response Format for Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_messaging_custom_response_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_messaging_custom_response_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7669d6936907b73ebba4ef51cf0378c42361ff8ddce8f84e2af9a31f781d3d8
description: To reference a custom messaging component throughout your agent’s instructions and reasoning actions, create a response format for it.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create a Custom Response Format for Messaging

To reference a custom messaging component throughout your agent’s instructions and reasoning actions, create a response format for it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create adaptive response formats: | Manage AI Agents AND [the required permissions for your agent type](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&type=5&language=en_US) |

Before you begin, create a messaging component in the Messaging Component Builder based on one of these components:

- Enhanced link
- Question with static options
- Question with dynamic options
- Time selector
- Form

1. From the App Launcher, enter Agent, and then select the **Agentforce Studio** app.
2. On the Agents tab, click the name of your agent.
3. On the Explorer panel, click **Messaging**.
4. In the Available Response Formats section, click **Add response format** and then select **New response format**.
5. In the New Response Format window, complete the fields.
    1. For the Component Type field, select **Messaging Component**.
    2. For the Component field, select the component that you want to create the response format for. If you don’t see your messaging component, make sure that it’s activated in the Messaging Component Builder.
6. To customize your new adaptive response format, click its name in the Explorer panel.
    1. The description helps the agent decide when to use this adaptive response format. To use the response format deterministically, use [render rules](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-render-rules.html) in a subagent’s reasoning actions.
    2. Set default values or variables for each input.
7. To test the adaptive response format, commit and then preview your agent with the Messaging connection in live test mode.

#### See Also

- [Messaging Component Types and Formats](https://help.salesforce.com/s/articleView?id=service.messaging_component_formats.htm&language=en_US)
- [Considerations for Messaging Components](https://help.salesforce.com/s/articleView?id=service.messaging_components_considerations.htm&language=en_US)