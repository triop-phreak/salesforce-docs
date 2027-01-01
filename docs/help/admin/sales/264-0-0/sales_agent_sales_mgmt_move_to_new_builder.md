---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c85fa6e4391fb55c2bace54e540d21238e6719240c9b6482a12321f0c1fa9b0b
title: Getting a Sales Agent in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sales_mgmt_move_to_new_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_move_to_new_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb03f67033e31475ecaabbf03309a95300d2ec6a747be112e97691434f991bad
description: You can't upgrade a Sales agent created in the legacy Agentforce Builder in Setup to the new Agentforce Builder in Agentforce Studio. How this affects you depends on whether you're setting up your Sales agent for the first time or you've already created one in the legacy builder.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Getting a Sales Agent in the New Agentforce Builder

You can't upgrade a Sales agent created in the legacy Agentforce Builder in Setup to the new Agentforce Builder in Agentforce Studio. How this affects you depends on whether you're setting up your Sales agent for the first time or you've already created one in the legacy builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

You can create agents only in Agentforce Builder in Agentforce Studio. Starting the week of August 11, 2026, if you turn on Pipeline Management or Account Management, Salesforce automatically creates your Sales agent in the new builder.

If you already created and activated a Sales agent in the legacy builder, it stays active and exactly as it is. When you're ready to get a Sales agent from the new builder, turn Pipeline Management or Account Management off and back on to automatically create your new Sales agent. Then, deactivate the legacy agent and activate it. If your legacy Sales agent has no customizations, you can use the new agent as is.

If you customized your legacy Sales agent, your new agent doesn't inherit these modifications. Before you activate the new agent, reapply your customizations and test them in the new builder. Because the new Agentforce Builder works differently from the legacy builder, you might need to adjust some customizations to work the way you expect. For example, the new Sales agent's subagents and actions are organized differently. If you added a custom action to a subagent of your legacy agent, make sure that you add it to the corresponding subagent for your new agent.

#### See Also

- [Activate or Deactivate Your Agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US&type=5)
- [Agentforce Builder Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_considerations.htm&language=en_US)
- [Agentforce Pipeline Management Components](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_components.htm&release=264.0.0&type=5 "Before you customize Agentforce Pipeline Management, make sure that you understand the different pieces that make it work.")
- [Agentforce Account Management Components](https://help.salesforce.com/s/articleView?id=sales.account_mgmt_components.htm&release=264.0.0&type=5 "Learn about the subagents, actions, flows, and prompt templates that support Agentforce Account Management.")
- [Build Enterprise-Ready Agents with the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_intro.htm&language=en_US&type=5)
- [Planning and Designing for Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_migrate_plan_design.htm&type=5&language=en_US)