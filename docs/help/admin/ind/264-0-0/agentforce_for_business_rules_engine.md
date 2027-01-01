---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e02c6e428588abad1dd56c97c1b092217ad6570a54d9e2cfedee363a1e4283c
title: Agentforce for Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/agentforce_for_business_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.agentforce_for_business_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e77d508eb860540ae2084182bb279d9d1bc8219096449ac4c89ffad9ac68649
description: When your Salesforce org has Business Rules Engine and Agentforce enabled, an active expression set or decision table becomes available as an agent action. Agents can then use these actions to run eligibility checks, calculations, and other business logic during a conversation.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Agentforce for Business Rules Engine

When your Salesforce org has Business Rules Engine and Agentforce enabled, an active expression set or decision table becomes available as an agent action. Agents can then use these actions to run eligibility checks, calculations, and other business logic during a conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td><td class="slds-cell-wrap" style="vertical-align:top;">Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td><td class="slds-cell-wrap" style="vertical-align:top;">Enterprise, Performance, Unlimited, and Developer Editions for orgs that have Business Rules Engine and Agentforce enabled. Required add-on licenses vary by agent type.</td></tr></tbody></table>

## Considerations for Referencing Business Rules Engine in Agent Actions

Before you reference an expression set or a decision table in an agent action, review these considerations.

- Only active expression set and decision table versions can be enabled as agent actions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note You can’t deactivate an expression set or decision table that is used as an agent action. First delete the agent action, and then deactivate the expression set or decision table.
- Expression sets that use a context definition can't be enabled as agent actions.
- For expression sets, each variable that's defined in the expression set version is added as an input or output on the agent action, using the variable's data type and description.
- For decision tables, each input and output field that's defined on the decision table is added as an input or output on the agent action, using the field's data type and description.
- If a decision table returns multiple output rows, an agent action reads only the first result. For an agent to work with multiple matching rows, call the decision table from an expression set, and reference the expression set in the agent action instead.
- Business Rules Engine variables and fields that use data types unsupported by agent actions aren't available to map as inputs or outputs.
- An agent action created from an expression set or decision table doesn't automatically pick up later changes to that expression set or decision table's variables or fields. If you add, remove, or change a variable or field after you create the agent action, update the agent action to bring its inputs and outputs back in sync.
- Access to an agent action that references an expression set or decision table follows the access control configured for that expression set or decision table in Business Rules Engine, in addition to any permissions required for the agent action itself.

- **[Reference an Expression Set or Decision Table in an Agent Action](https://help.salesforce.com/s/articleView?id=ind.reference_expression_set_or_decision_table_in_agent_action.htm&release=264.0.0&type=5)**  
    After you activate an expression set or decision table, create an agent action that references it, then map its variables to the agent action's inputs and outputs.

#### See Also

- [Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&type=5&language=en_US)
- [Create an Agent Action](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_create_agent_action.htm&type=5&language=en_US)
- [Business Rules Engine Integrations](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine_integrations.htm&release=264.0.0&type=5 "Expression sets and lookup tables—the Business Rules Engine components—can be called from Flow and Omnistudio. You can also use Business Rules Engine Business APIs to call these components from workflows that are created by using third-party tools.")