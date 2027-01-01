---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95d14f166e42f4f2e7961f794937cfc6cb75e4655126353f0ced2dbefaeaef78
title: Einstein Copilot for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_einstein_copilot_for_fsc_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_einstein_copilot_for_fsc_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c20ebb0e7a512438f7a0c44d95700814fb576de2047c55ca2dbb35ca42c329a2
description: Enhance your customer engagements by streamlining business tasks by using the power of conversational AI using Einstein Copilot. With the Einstein Copilot for Insurance, customer service representatives (CSR) can gain quick insights by using AI-generated summaries of Account, Insurance Policy, and Claim records.
products:
  - Insurance
release: "264"
---
# Einstein Copilot for Insurance

Enhance your customer engagements by streamlining business tasks by using the power of conversational AI using Einstein Copilot. With the Einstein Copilot for Insurance, customer service representatives (CSR) can gain quick insights by using AI-generated summaries of Account, Insurance Policy, and Claim records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-ons.</td></tr></tbody></table>

Einstein Copilot for Insurance:

- Is a trusted, natural language, semi-autonomous conversational AI assistant.
- Is customizable and is built on standard copilot actions that are ready to use. The actions that you assign to your copilot define what your copilot can do.
- Interacts with a large language model (LLM) such as ChatGPT.
- Is integrated with the Einstein Trust Layer, which is a secure AI architecture that is natively built into the Salesforce platform. The Einstein Trust Layer detects and masks sensitive data to prevent it from being exposed to a LLM. The copilot also respects controls such as licenses and user permissions, so you can limit the data that your users access and the actions they execute. A key feature of your prompt-to-response journey through the Einstein Trust Layer is zero data retention. Third-party LLMs never retain your data.
- Uses the user prompt and trusted Salesforce data to generate relevant and accurate responses.
- Can be accessed from multiple Salesforce pages and apps after it is activated.

The Einstein Copilot reasoning engine orchestrates how a copilot launches actions during a conversation to accomplish a task for the user. This reasoning engine is also called the planner service.

When a CSR opens the Einstein panel and enters a summarization request into the copilot, the planner service works with the LLM behind the scenes to carry out the request. The planner service:

- Interprets the user’s request and determines their intent.
- Dynamically builds a plan to fulfil the user’s request.
- Finds and launches the right action or set of actions to fulfil the request.

The copilot uses the Summarize Record standard action to generate a formatted summary by using pre-built [Record Summary Prompt Templates for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_record_summary_prompt_templates_for_fsc_insurance.htm&release=264.0.0&type=5 "To generate summaries of Account, Insurance Policy, and Claim records, the Einstein Copilot for Insurance or Einstein Summary for Insurance uses record summary prompt templates."). The prompt template is enriched with trusted data from Salesforce through [template-triggered prompt flows](https://help.salesforce.com/s/articleview?id=platform.flow_concepts_trigger_prompt_template_capability.htm&type=5).

SEE ALSO

[What’s Einstein Copilot?](https://help.salesforce.com/s/articleview?id=ai.copilot_overview.htm&type=5)

[How Einstein Copilot Works](https://help.salesforce.com/s/articleview?id=sf.copilot_how_copilot_works.htm&language=en_us&type=5)

[Trust and Einstein Copilot](https://help.salesforce.com/s/articleview?id=ai.copilot_trust.htm&type=5)

[Considerations for Einstein Copilot](https://help.salesforce.com/s/articleview?id=ai.copilot_considerations.htm&type=5)

[Standard Copilot Action Reference](https://help.salesforce.com/s/articleview?id=ai.copilot_actions_ref.htm&type=5)

[Set Up Einstein Copilot](https://help.salesforce.com/s/articleview?id=ai.copilot_setup.htm&type=5)