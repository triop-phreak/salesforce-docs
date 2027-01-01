---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6942ebb4e09504b94330198615c3b975630549dcdb6135753580bd7262a0be2
title: Deploy Changes to a Live Voice Agent in Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_update_live_voice_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_update_live_voice_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1e519d35038e628b8e4cbdc8f0ac6faed7f46839e20d0855903bea91f340b82
description: Deploy Apex classes, flows, and a new agent version in the right order so calls in progress keep working.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Deploy Changes to a Live Voice Agent in Order

Deploy Apex classes, flows, and a new agent version in the right order so calls in progress keep working.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

To activate an agent version, you need the Manage AI Agents permission and the permissions required for your agent type. See [Agent Types and Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&release=264.0.0&type=5 "Learn about agent types and default templates for specific clouds and common use cases.").

Apex classes and flows take effect when you deploy them, for every agent version. An agent version takes effect only when you activate it. Follow this order so the version that's currently live keeps working until your new version is active. For details, see [Update a Live Voice Agent Safely](https://help.salesforce.com/s/articleView?id=ai.agent_live_voice_agent_changes.htm&release=264.0.0&type=5 "Some changes to a live voice agent take effect the moment you deploy them and can break calls in progress. Learn which changes are safe at any time and which need a specific order.").

1. Deploy Apex classes and flows first, and keep every change backward compatible.
    
    Because these changes take effect at deploy, make sure the live version still works with them. Treat renaming or removing an input or output as a breaking change. To add a required input, see [Add a Required Input to a Live Voice Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_add_required_input_voice.htm&release=264.0.0&type=5 "Make an input required in stages so older agent versions and calls in progress keep working.").
2. Give the agent's run-as user access to any new Apex classes.
    
    If the user doesn't have access, the agent skips the action and shows no error. Permission set assignments are data, not metadata, so confirm them in each target org.
3. Deploy only the files for the new version.
    
    Don't include the files for the active version. A package that includes the active version fails as a whole. A package with only the new version's files creates an inactive version and leaves the live one alone.
    
    This behavior was tested with the Salesforce CLI and Metadata API, not with a release-management tool. For deploy commands and metadata ordering, see [Agent Script developer documentation](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html).
4. Test the new version before you activate it.
    
    In Agentforce Builder, preview the new version with live actions. This catches action and input mismatches before callers do.
5. Activate the new version, as its own step, at a quiet time.
    
    Nothing goes live until you activate. Avoid peak call volume. Deploying Apex classes or an agent version can briefly slow the agent's responses.
6. Check the result.
    
    Wait a few minutes, start a new session, and confirm it uses the new version. After each activation, watch for sessions that end with no caller or agent speech, and for escalations or transfers you didn't expect.

New sessions use the new version. Calls that started earlier finish on the version they began with. If something goes wrong, activate the earlier version to roll back. A rollback can't fix an Apex class or flow change that already broke the live version. Restore that change instead. For more, see [Versioning and Editing Agents](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&release=264.0.0&type=5 "Learn about the different states of agents as you create and iterate on your agents, including editable states and how to version your agent.").