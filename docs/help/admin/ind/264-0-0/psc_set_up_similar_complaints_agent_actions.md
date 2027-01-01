---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84def984853dd268efa26873ce2548e9c1552f6cc18b58d713173846d299b9da
title: Set Up Similar Complaints Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_similar_complaints_agent_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_similar_complaints_agent_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b839e34c91d3e60dab3a60ba7ea8ea31f3f71e2688679168fd5443fa3bbea27
description: Add the agent actions and prompt templates that let the Complaint Resolution Agent find similar complaints, similar unresolved complaints, and similar complaints against the same perpetrator.
products:
  - Public Sector
release: "264"
---
# Set Up Similar Complaints Agent Actions

Add the agent actions and prompt templates that let the Complaint Resolution Agent find similar complaints, similar unresolved complaints, and similar complaints against the same perpetrator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Complete the steps in [Set Up the Business Rule Engine for Complaint Resolution](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_business_rule_engine_for_complaint_resolution.htm&release=264.0.0&type=5 "Create the decision matrices and expression set that the Complaint Resolution Agent uses to score complaints and recommend a resolution priority.").

1. Add the **Find Similar Complaints** agent action and the **Get Record Details** agent action.
2. Add the **Find Similar Unresolved Complaints** agent action.
3. Add the **Find Similar Complaints Against Perpetrator** agent action and its corresponding flow.
4. For each agent action, add the corresponding prompt template and select the matching retriever.
    
    See [Create Prompt Templates in Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_create_template.htm&language=en_US).