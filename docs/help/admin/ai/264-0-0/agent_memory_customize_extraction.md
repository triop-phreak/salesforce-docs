---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1503d3e95205c1047ec9e3c35ec36d965a365f5005a40bcf2fd498ecacda2a4e
title: Control What Your Agent Saves to Memory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_customize_extraction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_customize_extraction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e18265e97d5562239bf777c113d047c02a848472308b30abc28ec7bacc2078f
description: Custom extraction lets you define specific rules for what type of information your agent should and shouldn't save to agent memory.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Control What Your Agent Saves to Memory

Custom extraction lets you define specific rules for what type of information your agent should and shouldn't save to agent memory.

### Required Editions

To customize Agent Memory extraction, you must:

- Have Agent Memory enabled on your agent. See [Enable Agent Memory](https://help.salesforce.com/s/articleView?id=ai.agent_memory_enable.htm&release=264.0.0&type=5 "Enable Agent Memory at the agent level so the agent can recall relevant details from your users' conversations and personalize future responses. Enabling memory applies to all of your agent's users, and for Agentforce Employee agents in Lightning Experience, each user then individually chooses whether to opt in.").
- Use Agent Script in Agentforce Builder. Legacy agents don't support custom memory extraction.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15383e97">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15383e97 ">To create and edit prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15383e97 ">Modify Prompt Builder templates or admin access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15383e97 ">To configure Agent Script:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15383e97 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

When Agent Memory is enabled, your agent uses two built-in prompts to manage memories: an extract prompt that decides what to save from conversations, and a reconcile prompt that keeps existing memories up to date. By default, the extract prompt applies generic rules to all agents and may save information that isn't relevant to your agent's specific purpose.

For example, a corporate travel agent might save both business travel preferences (seat preferences, flight times) and personal travel plans (vacation destinations, family trips). If your agent should only remember business travel details, you can create a custom Extract User Memory prompt template to enforce these rules.

1. Create a new Extract User Memory prompt template with your custom extraction rules.
    
    See [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&release=264.0.0&type=5 "Select the type of prompt template to create based on your use case. Based on the template type, define the resources available for the template.") for detailed steps. When selecting the template type, choose **Extract User Memory**.
    
    In your template, define:
    
    - **What to save**: The types of information relevant to your agent's purpose (e.g., "Save only the customer's support account details and issue history").
    - **What not to save**: Information your agent should ignore (e.g., "Do not save personal information unrelated to support tickets").
    - **Mixed input rules**: How to handle conversations that contain both relevant and irrelevant information (e.g., "If a customer mentions both a support issue and personal details, extract only the support issue").
    
    **Example**: For a corporate travel agent, your template might specify:
    
    **Save**: Seat preferences, preferred flight times, meal preferences, hotel chains, loyalty program details
    
    **Don't save**: Personal travel preferences, vacation plans, family travel details, weekend getaway information
    
    **Mixed input**: If a user mentions both business and vacation travel, extract only the business travel information
2. Note the template's API name (the unique identifier you'll use in your agent script).
    
    The API name is typically shown in the template's properties. For example, travel\_memory or corporate\_travel\_extraction.
3. Open your agent in Agentforce Builder and switch to **Script** view.
4. In the Agent Script, locate the memory section under context.
    
    If your agent already has memory enabled, you'll see a structure like:
    
    ```
    context:
      memory:
        enabled: True    
      user_profile:
        enabled: True
      past_conversations:
        enabled: True
    ```
5. Under memory, add semantic section then add prompts. The structure will add curate and reconcile elements with default targets. The structure will look like:
    
    ```
    context:
      memory:
        enabled: True
        semantic:
          prompts:
            curate:
              target: "Specifies the type and API name of the prompt t..."
            reconcile:
              target: "Specifies the type and API name of the prompt t..."
      user_profile:
        enabled: True
      past_conversations:
        enabled: True
    ```
6. Update the target under curate, replacing the quoted text with your prompt template's API name in the format `"prompt://[your prompt's API name]"`.
    
    **Example**: For the travel agent, replace it with:
    
    ```
      semantic:
        prompts:
          curate:
            target: "prompt://[travel_memory]"
          reconcile:
            target: "Specifies the type and API name of the prompt t..."
    ```
    
    The reconcile prompt remains unchanged—it continues to use the default logic to keep memories up to date.
7. Delete the reconcile row and its target.
8. Save your changes.
9. Start a preview conversation to test the new extraction behavior.
    
    Provide information that includes both relevant and irrelevant details to verify that your agent extracts only what you specified in your custom template. For the travel agent example, mention both business and vacation preferences, then check that only business preferences are saved.
10. Commit and [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").
    
    Once activated, your agent uses your custom extraction rules for all new conversations. Existing memories are not affected.

**To revert to default extraction**: Replace the custom template reference in your Agent Script with the default extraction prompt. Then save, commit, and activate a new version.

**To update extraction rules**: Edit your Extract User Memory template, then commit and activate a new version of your agent. The updated rules apply to all new conversations from that point forward.

**Related topics**:

- [Manage Your Agent's Memories](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage.htm&release=264.0.0&type=5 "Manage how your Agentforce agents remember information about you across conversations.")
- [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&release=264.0.0&type=5 "Select the type of prompt template to create based on your use case. Based on the template type, define the resources available for the template.")