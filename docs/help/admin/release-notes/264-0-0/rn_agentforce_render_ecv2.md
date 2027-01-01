---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 884b27b486c8b93faa5f9b8f11547e141d34e72d85af67edfe1a0e9e9aa80c41
title: Control How Action Outputs Appear on Enhanced Chat v2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_render_ecv2.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_render_ecv2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79f92f862f5cc58856a8d558243804ba81bd2ae322ff3941fa24a0741a1b58c3
description: Make sure that Agentforce always renders an agent action's output the same way on Enhanced Chat v2 with render rules. You can now format an action's output with a standard or custom Lightning web component (LWC) and set the LWC’s input and output values.
products:
  - Cross Cloud
release: "264"
---
# Control How Action Outputs Appear on Enhanced Chat v2

Make sure that Agentforce always renders an agent action's output the same way on Enhanced Chat v2 with render rules. You can now format an action's output with a standard or custom Lightning web component (LWC) and set the LWC’s input and output values.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of November 30, 2026.

**How:** In Agentforce Builder, open an agent with the Enhanced Chat v2 connection. Then, [create a custom response format for Enhanced Chat v2](https://help.salesforce.com/s/articleView?id=ai.agent_enhanced_chat_v2_custom_response_format.htm&language=en_US).

To use render rules with the custom response format, click a subagent’s name from the Explorer panel. In the Actions Available for Reasoning section in Canvas view, place your cursor next to an action and then select **Render As**. Select the connection and response format that you want that agent to use for the action output.

![Cancel Order action in the Actions Available for Reasoning section of a subagent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/agentforce/rn_agentforce_render_ecv2.png)

Or, in the actions section in Script view, specify a connection and response format with the `when` and `render` nested inline actions. And set the LWC’s input values with the `with` inline action.

```
CancelOrder: @actions.CancelOrder
    with orderNumber = ...
    when @connection.customer_web_client
        render: @response_formats.StatusMessage
            with statusMessageRenderer = {
                message: @outputs.message,
                details: @outputs.details,
                isSuccess: True
            }
            show_and_return: True
    when @connection.messaging
        render: @response_formats.messaging_rich_link
            show_and_return: True
```

#### See Also

- [_Salesforce Help_: Building Agents in Canvas View](https://help.salesforce.com/s/articleView?id=ai.agent_canvas.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Custom Response Format for Enhanced Chat v2](https://help.salesforce.com/s/articleView?id=ai.agent_enhanced_chat_v2_custom_response_format.htm&type=5&language=en_US)
- [_Agentforce Developer Guide_: Configure Action Output Format with Render Rules](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-render-rules.html)