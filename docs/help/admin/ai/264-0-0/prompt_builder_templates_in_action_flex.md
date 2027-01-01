---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53e956a93dfc3ac9ecee6f9b4e17a1c79280b1d654aefe9e84146b99e490de96
title: Flex Prompt Templates in Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_templates_in_action_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_templates_in_action_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6744c7a6f947aa06c4d5da25d51dd7efbb297076cebdd7ba0e7143cae334bad4
description: Flex prompt templates are specific to your use cases, so call them wherever you need them in your org. Build custom UI or use REST API to call them with an invocable action.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Flex Prompt Templates in Action

Flex prompt templates are specific to your use cases, so call them wherever you need them in your org. Build custom UI or use REST API to call them with an invocable action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

Because flex templates are so customizable, you can use them in almost any way you want in your org. Enabling them is specific to the use case. For example, a prompt that generates a newsletter using several Product, Campaign, and Event records belongs on a different page than a prompt that generates a text message following up on a Customer Case.

## Call a Prompt as an Invocable Action

Work with your Salesforce developer to create an invocable action that calls a prompt template in your org. See [Generate a Prompt Response](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_obj_generate_prompt_response.htm) in the Actions Developer Guide.

#### See Also

- [Add Flow Merge Fields to a Flex Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_flows_flex.htm&release=264.0.0&type=5 "Build a flow that compiles information from multiple sources, and then add a flow merge field to your prompt template.")