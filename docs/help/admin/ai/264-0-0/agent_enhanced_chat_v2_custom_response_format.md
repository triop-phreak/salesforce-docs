---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83e94ed73b55e75d1db70f0e22ed920bb83243af9ef24c663dba8534e3d4b279
title: Create a Custom Response Format for Enhanced Chat v2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_enhanced_chat_v2_custom_response_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_enhanced_chat_v2_custom_response_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbe9a12c9274a117d2e07b4ea7e8ea2679b685ff6955a4ce5955fb896dfb2118
description: To reference a Lightning web component (LWC) throughout your agent’s instructions and reasoning actions, create a response format for it.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create a Custom Response Format for Enhanced Chat v2

To reference a Lightning web component (LWC) throughout your agent’s instructions and reasoning actions, create a response format for it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create adaptive response formats: | Manage AI Agents AND [the required permissions for your agent type](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&type=5&language=en_US) |

Before you begin, create a Lightning web component (LWC). The LWC must target [`lightning__AgentforceOutput`](https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-agentforce-output.html).

Currently, when you create and use an adaptive response format for an LWC, these considerations apply.

- Only LWCs with [basic type](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-basic.html) inputs are supported. Complex inputs, such as lists and nested objects, aren't supported.
- When you use render rules with this response format, you can only use one LWC-based response format per subagent action.

1. From the App Launcher, enter Agent, and then select the **Agentforce Studio** app.
2. On the Agents tab, click the name of your agent.
3. On the Explorer panel, click **Enhanced Chat v2**.
4. In the Available Response Formats section, click **Add response format** and then select **New response format**.
5. In the New Response Format window, complete the fields.
    1. For the Component Type field, select **Lightning Web Component**.
    2. For the Component field, select the component that you want to create the response format for. If you don’t see your Lightning web component, make sure that the component targets `lightning__AgentforceOutput` and that you set `isExposed` to true in the component’s js-meta.xml file.
6. To use an LWC-based adaptive response format, set its input values.
    1. To set default input values, click the adaptive response format's name in the Explorer panel. Then edit it in Canvas or Script view.
    2. To set its input values dynamically, use render rules in a subagent’s reasoning actions.
7. After you create the adaptive response format, you can reference it throughout your agent the same way as other response formats.
8. To test the adaptive response format, commit and then preview your agent with the Enhanced Chat v2 connection in live test mode.
9. After you commit and activate your agent, publish your Enhanced Chat v2 deployment.

#### See Also

- [_Agentforce Developer Guide:_ Custom Lightning Type Examples](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types-examples.html)
- [_Lightning Types Developer Guide_](https://developer.salesforce.com/docs/platform/lightning-types/overview)
- [_Lightning Web Components Developer Guide_](https://developer.salesforce.com/docs/platform/lwc/overview)