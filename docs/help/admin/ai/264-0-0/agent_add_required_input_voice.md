---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9c768278d46ce34cc004a39ab071757d10a3b2c508ff94c455230c44a537483
title: Add a Required Input to a Live Voice Agent Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_add_required_input_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_add_required_input_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d38ac4898aec8e06a7640df64b8e28ff441ce34a4fe29bf8574fc23b94384f2d
description: Make an input required in stages so older agent versions and calls in progress keep working.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Add a Required Input to a Live Voice Agent Action

Make an input required in stages so older agent versions and calls in progress keep working.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

To activate an agent version, you need the Manage AI Agents permission and the permissions required for your agent type. See [Agent Types and Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&release=264.0.0&type=5 "Learn about agent types and default templates for specific clouds and common use cases.").

Don't make an input required on an Apex action that the live version uses. Any version that doesn't send the input fails as soon as you deploy. Add the input in three steps instead. For background, see [Update a Live Voice Agent Safely](https://help.salesforce.com/s/articleView?id=ai.agent_live_voice_agent_changes.htm&release=264.0.0&type=5 "Some changes to a live voice agent take effect the moment you deploy them and can break calls in progress. Learn which changes are safe at any time and which need a specific order."). For the full deploy order, see [Deploy Changes to a Live Voice Agent in Order](https://help.salesforce.com/s/articleView?id=ai.agent_update_live_voice_agent.htm&release=264.0.0&type=5 "Deploy Apex classes, flows, and a new agent version in the right order so calls in progress keep working.").

1. Add the input as optional.
    
    Add the new input to your Apex class without requiring it, and then add it to your custom action with **Require input** turned off. Calls in progress and new sessions keep working. For the steps, see [Create a Custom Action](https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&release=264.0.0&type=5 "You can create a custom action from the asset library or from within an agent in Agentforce Builder. When you create an action from the asset library, it’s available to add to multiple agents and versions. When you create an action from within an agent in Agentforce Builder, it’s available only to that agent.").
2. Commit an agent version that sends the input everywhere the action is called.
    
    In Agentforce Builder, preview the new version first. Make sure every place that calls the action sends the input. Otherwise, the action fails even on the new version. For more on committing, see [Versioning and Editing Agents](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&release=264.0.0&type=5 "Learn about the different states of agents as you create and iterate on your agents, including editable states and how to version your agent.").
3. Activate the new version.
    
    For the steps, see [Activate or Deactivate Your Agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5).
4. Wait until all sessions on older versions end. Then make the input required.
    
    To estimate the wait, use the longest call you expect. For more, see [Why Voice Agents Need Extra Care](https://help.salesforce.com/s/articleView?id=ai.agent_live_voice_agent_changes.htm&release=264.0.0&type=5).

The action requires the input, and no live version is left that doesn't send it.

If calls fail after you make the input required, restore the Apex class to the version where the input is optional. Activating the earlier agent version doesn't fix a change that already broke the live version.