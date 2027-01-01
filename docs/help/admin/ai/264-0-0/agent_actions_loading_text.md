---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9b4a24f1dc0aca6729a545828f903db668314cf8b2a9785c89e2a3f29205ab0
title: Edit the Loading Text for an Agent Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_actions_loading_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_actions_loading_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed8802f85443b222e649cc6cb528290dbd88dbb919ce28ac67bef9ac1f9101cf
description: Loading text tells the user what an agent is doing while an action runs in the background. For editable actions, both standard and custom, you can specify the loading text and tailor it for each action individually.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Edit the Loading Text for an Agent Action

Loading text tells the user what an agent is doing while an action runs in the background. For editable actions, both standard and custom, you can specify the loading text and tailor it for each action individually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216245e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216245e78 ">To edit an agent action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216245e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

After you add actions to your agent, tune each action's loading text as a conversation quality step. When an agent runs an action, there's a short pause while the action works in the background. Loading text fills that pause by telling the user what's happening, such as “Checking on that order now.” You can specify loading text for editable actions, both standard actions that support editing and [custom actions](https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&release=264.0.0&type=5 "You can create a custom action from the asset library or from within an agent in Agentforce Builder. When you create an action from the asset library, it’s available to add to multiple agents and versions. When you create an action from within an agent in Agentforce Builder, it’s available only to that agent."). If you don't specify loading text for an action, the agent shows default text, such as “Working,” “Making progress,” or “Checking my notes.”

Loading text is a per-action property, so you edit it on each action individually. Edit loading text in either of two views.

- **Canvas view.** The visual action configuration in Agentforce Builder. Canvas view takes a single loading text value.
- **Script view.** The Agentforce Script for your agent. In Script view, you can provide multiple phrasings that the agent rotates through.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Loading text matters most for voice agents. In a voice conversation, loading text is spoken aloud, so it fills what would otherwise be silence while the action runs and reassures the user that the agent is still working. Write loading text as a natural spoken phrase rather than a short chat label, and keep it to about one sentence. To keep repeated calls from sounding repetitive or robotic, provide several phrasings for the agent to rotate through, as described in Edit Loading Text in Script View. Rotation applies to both chat and voice, depending on the channel, and is especially important for a voice agent speaking with a customer.

Showing loading text in Enhanced Chat conversations requires extra setup. See [Show Progress Indicators in Enhanced Chat v1 Sessions](https://help.salesforce.com/s/articleView?id=ai.service_agent_messaging_progress_indicators.htm&release=264.0.0&type=5 "Loading text tells the user what an agent is doing while an action runs in the background. To show your users loading text in Enhanced Chat v1, set up typing indicators. Users see loading text by default on Enhanced Chat v2 channels. Optionally, customize the loading text color and label on the Embedded Service Deployments Settings Setup page.").

To edit loading text, put your agent in a draft state. To edit a committed agent, [create a new draft](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&release=264.0.0&type=5 "Create multiple versions of an agent to seamlessly iterate on your agent’s design. Create a version to experiment with different instructions, subagents, or actions and preserve your current configuration. Or create a version to save as a backup, so you can revert quickly.").

Test your agent to confirm that the loading text appears as expected. For a voice agent, confirm that it's spoken naturally.

## Edit Loading Text in Canvas View

Edit the loading text for a single action from its configuration in Agentforce Builder. Canvas view takes one loading text value per action.

1. In Agentforce Builder, open the action whose loading text you want to edit.
2. Turn on **Show loading text for this action**.
    
    When this setting is off, the agent shows default text, such as “Working,” “Making progress,” or “Checking my notes,” instead of text specific to this action.
3. In the **Loading Text** field, tell the user what the action is doing.
    
    When **Show loading text for this action** is on, **Loading Text** is required.
4. Save your changes.

Your loading text is saved and appears when the agent runs this action.

## Edit Loading Text in Script View

Edit loading text directly in your Agentforce Script. Script view is the only place to give an agent multiple phrasings to rotate through.

In Agentforce Script, two fields control loading text for an action. You edit these fields in the action's block in the script.

- include\_in\_progress\_indicator. Set to `True` to show loading text for the action. This field is the equivalent of the **Show loading text for this action** toggle in Canvas view.
- progress\_indicator\_message. The loading text itself. This field is the equivalent of the **Loading Text** field in Canvas view.

To provide several phrasings for the agent to rotate through, separate them with a literal `\n` in progress\_indicator\_message. On repeated calls to the action, the agent cycles through the phrasings in order, using the next one each time, so the conversation doesn't sound repetitive. Rotation is available only in Script view. Canvas view takes a single value.

1. In Agentforce Builder, open the action whose loading text you want to edit.
2. Select the **Script** toggle to switch to Script view.
3. Set include\_in\_progress\_indicator to `True`.
4. Set progress\_indicator\_message to your loading text. To rotate through multiple phrasings, separate them with `\n`.
    
    For example, this value gives the agent three phrasings to rotate through:
    
    ```
    progress_indicator_message: "Let me find that for you.\nOne moment while I pull up your order.\nChecking on that order now."
    ```
5. Save your changes.

Your loading text is saved and appears when the agent runs this action.