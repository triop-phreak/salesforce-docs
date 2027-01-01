---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11d3e87a2d4a4e2d6f08d595928fb9a04bab047181ed2646465c1a70f1cd5573
title: Configure a Feedback Prompt Before an Escalation Transfer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_feedback_before_escalation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_feedback_before_escalation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 783004c62dd1f2178a1d0f7183e9dcfaddd3dee8b9d0d2643e670a3d1c24dc6e
description: Add a feedback step to your escalation topic so the agent captures a response before it transfers the conversation to a human representative.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Configure a Feedback Prompt Before an Escalation Transfer

Add a feedback step to your escalation topic so the agent captures a response before it transfers the conversation to a human representative.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr></tbody></table>

User permissions needed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:66.66666666666666%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To configure feedback capture on an Agentforce agent</td><td class="slds-cell-wrap" style="vertical-align:top;">Manage Agentforce Service Agents AND Manage AI Agents</td></tr></tbody></table>

Before you begin:

- Your org has Agentforce Help Agent enabled.
- Your Help Agent is deployed to at least one channel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note If you created your Help Agent through Quick Service Agent Configuration in Salesforce Go, editing the agent in Agentforce Studio can end your ability to manage that agent through Quick Service Agent Configuration. Edit in Agentforce Studio only if you're ready to manage the agent there going forward.

1. From the App Launcher, enter Agent, and then select **Agentforce Studio**.
2. On the Agents tab, click the name of your Help Agent.
3. Choose one of these patterns to make sure feedback is captured before the conversation transfers to a human representative:
    1. Add the `SubmitConversationFeedback` action to the Escalation subagent.
    2. Add subagent instructions telling the agent to invoke the action before the transfer runs.
4. Click **Save**.
5. Preview the agent to confirm that the feedback prompt appears before the transfer.
6. In Digital Wallet, open the Flex Credits card and confirm that a positive-feedback test session appears as a resolution.

#### See Also

- [Add an Action to a Subagent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_actions_add_asset_library.htm&language=en_US)
- [Add a Subagent to Your Agent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&language=en_US)