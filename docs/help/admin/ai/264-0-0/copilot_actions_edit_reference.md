---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6638a32dd70adb688e95cacc2fa641dcdda8ffdc31f810d8c909a2b261c79eff
title: Editing Standard Agent Action Reference Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_edit_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_edit_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37ed7e79a099db6995b2dc5fe7968bd1c96cf65541b7e8baebfcd17c6507f3af
description: Customize the behavior of some standard agent actions by editing the underlying flow or prompt template.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Editing Standard Agent Action Reference Actions

Customize the behavior of some standard agent actions by editing the underlying flow or prompt template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

You can edit the reference actions for standard agent actions built on overridable flows and prompt templates. For most changes, the agent action automatically calls the active version of a flow or prompt template and the changes are picked up automatically. However, if you add or remove inputs or outputs from the reference action, you must create a custom agent action to replace the standard agent action and add your updated inputs and outputs.

For some standard agent actions that use prompt templates, there are other ways to customize the behavior of the action.

- When an agent action uses prompt templates of a specific type in Prompt Builder (for example, the Summarize Record action uses the Record Summary prompt type), you can create a prompt template of that type. For more details, see the reference documentation for the standard action you want to customize or create a prompt template for.
- You can create a custom template based on a standard template. Then create a custom agent action to call the custom template, and replace the standard agent action.

#### See Also

- [Standard Agent Action Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&release=264.0.0&type=5 "Standard actions are included by default with your agents. Many standard agent actions are available to all users who have permission to access Agentforce. Other standard actions are built to work with specific clouds or products, so they require an additional license or permission. When you add a standard action to your agent, customize the action for your use case, including the underlying flow, prompt template, or other reference action.")
- [Override a Standard Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_override_standard_template.htm&release=264.0.0&type=5 "You can override some standard prompt templates to create one or more custom versions. Only one version can be active at a time. When you activate a standard prompt template override, it takes the place of the standard version.")