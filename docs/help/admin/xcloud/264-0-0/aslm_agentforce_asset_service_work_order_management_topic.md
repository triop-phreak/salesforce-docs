---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ca3f11f8d03915b16d2fde4ec6f04ba4fa03792c66788fdd667454f8ed6b048
title: "Agent Topic: Asset Service Work Order Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_agentforce_asset_service_work_order_management_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_agentforce_asset_service_work_order_management_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b05f2915c866f7095a2d11ed64d02bb975ad342c20b315d7bd407d16c6589863
description: Service representatives can use the Asset Service Management agent topic to retrieve accepted quotes, create work orders, and draft emails to share work order details with customers.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Agent Topic: Asset Service Work Order Management

Service representatives can use the Asset Service Management agent topic to retrieve accepted quotes, create work orders, and draft emails to share work order details with customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Here’s how service representatives can use the Asset Service Management agent to create work orders for products that require maintenance. The agent retrieves active and approved service quotes based on the asset and prompts the user to select a quote. After the quote is selected, the agent creates a work order from it and, if needed, offers to draft an email with the work order details.

  
| User Input | Action Used | Agent Response |
| --- | --- | --- |
| "Show me service quotes for the generator unit." | [Get Service Quote](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_svc_quote.htm&type=5&language=en_US) | Agent retrieves and presents active and approved quotes for the generator unit. |
| "Create a work order for quote Q-2031." | [Create Service Work Order](https://help.salesforce.com/s/articleView?id=ai.agent_ref_create_svc_wo.htm&type=5&language=en_US) | Agent creates a work order based on quote Q-2031. |
| "Can you summarize this work order?" | [Summarize Record](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&type=5&language=en_US) | Agent provides a summary of the work order details, including asset, issue, and service timeline. |
| "Send this work order to the customer." | [Draft Or Revise Email](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&type=5&language=en_US) | Agent generates an email draft containing the work order details. |

## Examples of Utterances That Trigger This Topic

- "Get the service quote."
- "Create a work order"
- "Generate a summary of the Work Order/Quote"
- "Create a Quote for the mentioned work type"