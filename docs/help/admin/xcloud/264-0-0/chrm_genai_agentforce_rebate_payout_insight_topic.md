---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19298246f905e5ed0ea6a8a2db5c1ca83c856c6cfa00c0cf6068c047de7c7b4c
title: "Agent Topic: Rebate Payout Insight"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_genai_agentforce_rebate_payout_insight_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_genai_agentforce_rebate_payout_insight_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ba2f9f3d04327104e23a605f86d8c5b645eed280ce11c0380c5c88f0d705481
description: Rebate administrators can use the Rebate Payout Insight agent topic to summarize rebate payouts, provide traceability for aggregates, and review payout details for program members. This agent ensures accurate tracking of rebate program activities without performing any direct updates to rebate-related records.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Agent Topic: Rebate Payout Insight

Rebate administrators can use the Rebate Payout Insight agent topic to summarize rebate payouts, provide traceability for aggregates, and review payout details for program members. This agent ensures accurate tracking of rebate program activities without performing any direct updates to rebate-related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing and Agentforce 1 Automotive Editions. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

Here’s how rebate administrators can use the Rebate Payout Insight agent to quickly review payout details and trace aggregates for program members.

By using natural language queries, the administrator can request a summary of rebate payouts for a specific period. The agent then provides traceability for aggregates, highlights payouts not generated due to configuration or data issues, and presents totals by program and rebate type, ensuring accurate tracking of rebate program activities without performing any direct updates to rebate-related records.

  
| User Input | Action Used | Agent Response |
| --- | --- | --- |
| "Show me the summary for this member" | [Summarize Rebate Payouts for a Member](https://help.salesforce.com/s/articleView?id=ai.agent_ref_summarize_rebate_payout_member.htm&language=en_US) | The agent retrieves the overall payout summary for the specified rebate program member, identifying the member record first if not already known. If multiple members exist for the account, it prompts the user to select one before showing the summary. |
| "Show me all payout sources for this rebate type payout" | [Get Rebate Type Payout Sources](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_rebate_type_payout_source.htm&language=en_US) | The agent fetches all payout sources for the specified rebate type payout and displays them in a viewRecordList. f there are more than three records, it provides an option to see additional items and asks the user to select a payout source by name or serial number to proceed. |
| "Show me the detailed summary for this member aggregate" | [Get Aggregate Summary](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_aggregate_summary.htm&language=en_US) | The agent retrieves and displays a comprehensive summary of the specified rebate member product aggregate, including its status, rebate type, period, benefits, quantities, rebate and payout amounts, and other related financial details. |
| "Show me the list of payout periods for this member" | [Get Payout Periods For a Member](https://help.salesforce.com/s/articleView?id=ai.agent_ref_payout_periods_member.htm&language=en_US) | The agent retrieves all payout periods for the specified rebate program member and displays them in a viewRecordList. If more than three records are available, it provides an option to see additional items and prompts the user to select a payout period by typing its name or serial number. |
| Show me the pending aggregates for this payout period | [Get Aggregate Sources for a Member](https://help.salesforce.com/s/articleView?id=ai.agent_ref_aggregate_sources_member.htm&language=en_US) | The agent fetches all pending or processed rebate aggregate sources for the specified payout period and displays them in a viewRecordList. If there are more than three records, it provides an option to see additional items and prompts the user to select an aggregate by typing its name or serial number for the next action. If no payout period is in context, it first calls GetPayoutPeriodsForMember to let the user select a period. |
| Show me all rebate type payouts for this payout period | [Get Rebate Type Payouts For a Member](https://help.salesforce.com/s/articleView?id=ai.agent_ref_rebate_type_payouts_member.htm&language=en_US) | The agent retrieves all rebate type payouts for the specified payout period and displays them in a viewRecordList. If more than three records exist, it provides an option to see additional items and prompts the user to select a payout by typing its name or serial number for the next action. |
| Show me the summary for this rebate type payout source | [Summarize Rebate Type Payout Source](https://help.salesforce.com/s/articleView?id=ai.agent_ref_summarize_rebate_type_payout_source.htm&language=en_US) | The agent generates a summary of the specified rebate type payout source, including its aggregates, benefits, and top transaction journals. If the payout source name is provided, it first uses IdentifyRecordByName to retrieve the record ID before generating the summary. |
| Show me the member summary for this period | [Summarize Rebate Payouts by Period](https://help.salesforce.com/s/articleView?id=ai.agent_ref_summarize_rebate_payouts_period.htm&language=en_US) | The agent retrieves the Rebate Program Member summary for the specified period. If the member’s rebateProgramMemberId is not already in context but the name is provided, it first uses IdentifyRecordByName to fetch the ID. It then uses the payoutPeriodId from mfgPayoutPeriodId to generate the summary. |

## Examples of Utterances That Trigger This Topic

- "Show me the overall member summary for this Rebate Program Member"
- "Show pending aggregates for this member"