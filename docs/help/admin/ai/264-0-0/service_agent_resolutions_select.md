---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 623f5117d7a4c3e6e10e278c19ce4c295137949286d79bbe2defd6dd4cba9706
title: Select a Billing Mode for Your Service Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/service_agent_resolutions_select.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.service_agent_resolutions_select.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 438b0c50e78e5b9dea1c2f415aa9d091ab9ab9c978671984a8918d01938ea623
description: Manage whether your Agentforce Service agent is metered by action or resolution from its Agent Settings page, or you can modify your agent’s script. Your selection applies only to this agent and applies to all versions of the agent. Your changes apply when you activate your agent.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Select a Billing Mode for Your Service Agent

Manage whether your Agentforce Service agent is metered by action or resolution from its Agent Settings page, or you can modify your agent’s script. Your selection applies only to this agent and applies to all versions of the agent. Your changes apply when you activate your agent.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions. Resolution-based billing requires Help Agent
                Resolutions, Agentforce Self-Service Login, or Agentforce Self-Service Member.
              </p>
              <p style="margin-bottom:0;">If
                you’re interested in resolution-based billing for Agentforce Service agents,
                contact your Salesforce Account Executive.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d147810e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147810e74 ">To select a billing mode:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147810e74 ">Manage AI Agents AND Manage Agentforce Service Agents</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note These steps apply to Agentforce Service Agents that you create from a template or from scratch. [Help Agents](https://help.salesforce.com/s/articleView?id=service.help_agent_setup.htm&type=5&language=en_US), created through Salesforce Go, are Agentforce Service agents, but they’re billed by resolution by default. You can’t change the billing for a Help Agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If you don’t have the required entitlements for resolution-based billing:

- Billing settings aren’t available on the Agent Settings page.
- If you edit your agent’s script to specify resolution-based billing, there’s no change to billing and the agent is metered per action.

Plan to change the billing mode only when the agent has no active sessions. Changing billing during active sessions can result in duplicate billing for the session or other billing inconsistencies. Deactivate your agent and confirm that it doesn’t have any active sessions. Keep session timeout limits in mind.

To make changes to your agent, it must be in a draft state. If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users."). If you want to make changes to a committed agent, [create a new draft](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&release=264.0.0&type=5 "Create multiple versions of an agent to seamlessly iterate on your agent’s design. Create a version to experiment with different instructions, subagents, or actions and preserve your current configuration. Or create a version to save as a backup, so you can revert quickly.").

1. Open your agent in Agentforce Builder.
2. To select a billing mode in Canvas view:
    1. From the Explorer panel, click **Agent Settings**.
    2. From the Billing section, select **Actions** or **Resolutions**.
        
        ![Billing setting with Resolutions selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/service_agent_resolutions_select.png)
3. To specify a mode in Script view, in your agent’s `config` block, add the `billing` field and specify a `mode` value.
    
    ```
    config:
        billing:
            mode: "ACTION_BASED" | "RESOLUTION_BASED"
    ```
4. Save your changes.
5. If you’ve opted in to resolution-based billing, [configure your agent to collect feedback](https://help.salesforce.com/s/articleView?id=service.help_agent_configure_feedback_prompts.htm&type=5&language=en_US).
    
    User feedback is required for accurate resolution metering. Unlike Help Agents created through Salesforce Go, Agentforce Service Agent templates don’t generally collect feedback out of the box. To ensure that successful outcomes are counted as resolutions, customize your agent to prompt your customer for feedback. We recommend collecting feedback before an escalation transfer and after the agent completes a task or answers a question. You can use the standard Feedback Manager subagent and the standard Submit Conversation Feedback action from the asset library.
6. When you're ready, [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").

After you change the billing mode for an agent, verify that you’re being billed as expected in Digital Wallet. We recommend checking your consumption daily for the first week after changing billing modes to confirm that your Flex Credit consumption matches your billing mode. See [Monitor Usage for Consumption-Based Products in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_monitor_usage.htm&type=5&language=en_US).

If you’ve turned on resolution-based billing for a Service agent, [turn on Help Agent](https://help.salesforce.com/s/articleView?id=service.service_agent_quick_configuration.htm&type=5&language=en_US) from Salesforce Go to get purpose-built resolution monitoring. After you've turned on Help Agent, your Service agent is visible in the list view of the Help Agents tab of the Service Console. You can’t open or edit the agent with Quick Service Agent Configuration. See [View and Edit a Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_edit.htm&type=5&language=en_US). Use the Billing Resolution Analytics page to analyze your agent’s performance and resolution metrics. See [Analyze Help Agent Performance and Resolution Metrics](https://help.salesforce.com/s/articleView?id=service.help_agent_analyze_performance.htm&type=5&language=en_US).