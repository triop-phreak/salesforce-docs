---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd957a74f8983d90025d1a727ee6665657b977afd0bc8af3762b4dd44a6eaa84
title: "Subagent: Sales Agreement Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_sales_agreement_management_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_sales_agreement_management_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e767cfe139b735906e6a1d8ac0e7cf1f51f1eee73af437b60fa979b81482d45
description: Helps account managers create performance summaries, identify key deviations from the plan, and initiate follow-up actions such as scheduling visits and sending performance update emails.
products:
  - Manufacturing
release: "264"
---
# Subagent: Sales Agreement Management

Helps account managers create performance summaries, identify key deviations from the plan, and initiate follow-up actions such as scheduling visits and sending performance update emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

Here’s how sales representatives at manufacturing companies can quickly assess the performance of a key sales agreement using Agentforce.

   
| Instructions | Example Utterance or User Input | Agent Response | Standard Action Engaged |
| --- | --- | --- | --- |
| Identify a specific sales agreement and generate a performance summary. | "Show me the performance summary for the ACME Q2 agreement." | The agent retrieves the specific sales agreement by name and generates a summary that highlights key deviations between planned and actual performance. | [Identify Record By Name](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&type=5&language=en_US), [Summarize Sales Agreement Performance](https://help.salesforce.com/s/articleView?id=ai.agent_ref_summarize_sales_agreement_performance.htm&type=5&language=en_US) |
| Draft a follow-up communication based on the performance summary. | "Draft a follow-up email about the performance." | The agent drafts a performance update email using details from the generated summary, allowing the user to review or edit the content before sending. | [Draft Or Revise Email](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&type=5&language=en_US) |
| Schedule a site visit based on specific instructions and dates. | "Create a visit for the ACME account next Tuesday to discuss the Q2 deviations." | The agent creates a visit record based on the user-specified instructions, date, and context provided in the prompt. | [Create Visit for Context Record](https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_createvisit.htm&type=5&language=en_US) |

## Examples of Utterances That Trigger This Topic

- “Summarize this Sales agreement"
- "Show me the products with highest deviations for this sales agreement"
- "Tell me which are the products that I need to focus on for this sales agreement"
- "Give me the product deviations for this sales agreement"
- “Performance summary for this sales agreement”
- “Analyze the deviations for this sales agreement”
- "Create a visit for the ACME account"

## Considerations

The Sales Agreement records should be accurate and up to date for effective summaries and validations.