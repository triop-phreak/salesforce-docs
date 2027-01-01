---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c34cf9bda9f82e8e82db72ecaf767fa4996ce099edbd3cbd030aac76f8c0dd8b
title: Customize Conversation Recommendations for Agentforce Employee Agents in Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/customize_welcome_reco_for_aea.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.customize_welcome_reco_for_aea.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e403e932992af80ac65234d0a876c3cd8106b9df4aeb247043b3370eccd65245
description: Customize conversation recommendations to suggest prompts your employees can use with your Agentforce Employee Agent, so they can select a prompt to start a conversation instead of typing from scratch. Conversation recommendations include welcome recommendations that appear on the welcome screen when the Agentforce panel opens, and recommendations that appear after agent responses during a conversation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Customize Conversation Recommendations for Agentforce Employee Agents in Agentforce Builder

Customize conversation recommendations to suggest prompts your employees can use with your Agentforce Employee Agent, so they can select a prompt to start a conversation instead of typing from scratch. Conversation recommendations include welcome recommendations that appear on the welcome screen when the Agentforce panel opens, and recommendations that appear after agent responses during a conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d234006e78">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d234006e81">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234006e78 ">To build and manage Employee agents:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d234006e81 ">
              <p>Manage AI Agents</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [set up Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US). Data Cloud is required only for recommendations that appear after agent responses. Without Data Cloud, these recommendations don't appear, even when Recommendations After Agent Responses is turned on. Welcome recommendations don't require Data Cloud.

## Customize Conversation Recommendations in Agentforce Builder

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important To make changes to your agent, the agent version must be in a draft state. You can't edit a committed version. To make changes, [create a draft](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&release=264.0.0&type=5 "Create multiple versions of an agent to seamlessly iterate on your agent’s design. Create a version to experiment with different instructions, subagents, or actions and preserve your current configuration. Or create a version to save as a backup, so you can revert quickly."), which creates a new, editable version.

To customize conversation recommendations in Canvas view, your agent must be in the new Agentforce Builder. If your agent is in the legacy builder, see [Upgrade an Agent from the Legacy Builder to the New Builder](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create_upgrade.htm&release=264.0.0&type=5 "Create a new version of an agent from the legacy Agentforce Builder in Setup in the new Agentforce Builder in Agentforce Studio, with just a few clicks. The new version contains all of the original agent's subagents, actions, system messages and settings, data, and connections, converted to Agent Script. Upgrading an agent doesn't affect the original agent in the legacy builder. You can continue to access and edit the agent in the legacy builder.").

1. From the App Launcher, enter Agent, and select **Agentforce Studio**, and then click **Agents**.
2. Click the name of the Agentforce Employee agent that you want to customize.
3. In the Explorer panel (1), open **Settings** (2) and click **System** (3).
4. Under Conversation Recommendations, turn on **Recommendations After Agent Responses** (4).
    
    Use this option to show dynamic prompts that the agent suggests during a conversation.
5. Turn on **Recommendations on the Welcome Screen** (5).
    
    Use this option to control welcome recommendations that appear when the Agentforce panel opens.
6. For **Type of Welcome Screen Recommendations** (6), select **Static** or **Dynamic**.
    
    Static lets you define custom prompts. Dynamic lets the agent generate prompts based on page context—the current page your user is viewing (such as a record page, list view, or app home page). For example, if a user opens the agent while viewing a Case record, the agent suggests prompts like "Summarize this case" or "Draft a response."
7. If you selected Static, enter a prompt in **Recommended Prompt** (7), and then click **Add Prompt** (8) to add more.
    
    Add at least 3 and up to 20 prompts, with each prompt containing 5–50 characters. Up to three prompts appear on the welcome screen at a time. The order of the prompts in the list determines priority among matching prompts.
    
    Which prompts appear depends on how well each one matches the page your user is viewing, such as a record, list view, or app home page. Write meaningful, clear prompts, and use your full list of up to 20 to cover different pages or record types, so the agent can match the most relevant ones to each page.
    
    ![Conversation recommendations turned on in Agentforce Builder canvas view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_conversation_reco_canvas.png)
8. Save your changes.

After you activate your agent, the configured prompts appear on the welcome screen when the Agentforce panel opens, and the agent suggests dynamic prompts during a conversation.

You can also configure conversation recommendations in Script view. Under `system`, define them in a `recommended_prompts` block, and set `welcome_screen` and `in_conversation` to `True` or `False`, and list the welcome prompts under `starter_prompts`.

```
recommended_prompts:
    welcome_screen: True
    in_conversation: True
    starter_prompts:
        - "Summarize Acme Account"
        - "Get Details for Global Media"
        - "Draft an email to Jon Amos"
```

## Customize Welcome Recommendations in the Legacy Builder

1. From Setup, in the Quick Find box, enter Agent, and then select **Agentforce Agents**.
2. Click the name of the Agentforce Employee agent you want to customize welcome recommendations for.
3. If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").
4. From the Agent Details page, select the **System Messages** tab.
5. Select **Create Your Own** and add your welcome recommendations.
    
    Add at least three and up to twenty welcome starter recommendations, with each prompt containing 5–50 characters. Up to three prompts appear on the welcome screen at a time. The order of the prompts in the list determines priority among matching prompts.
    
    Which prompts appear depends on how well each one matches the page your user is viewing, such as a record, list view, or app home page. Write meaningful, clear prompts, and use your full list of up to 20 to cover different pages or record types, so the agent can match the most relevant ones to each page.
6. Save your changes.