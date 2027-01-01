---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f8740db4bb7a323e4be032db5957586805d870bca78f2c0fccedf9c76bde932
title: Sales | Verify Sales Customer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_verify_sales_customer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_verify_sales_customer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aa59970d3aca3a62fba9b188336511c684c36fd9324cbfc3a8fa81eb0ce313f
description: Compares the customer’s entered code with the generated verification code from the Send Verification Code agent action to determine if the customer is verified.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Sales | Verify Sales Customer

Compares the customer’s entered code with the generated verification code from the Send Verification Code agent action to determine if the customer is verified.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

| User Permissions Needed |
| --- |
| Set Up Inbound Lead Generation |
| Inbox Scheduling Proxy Users |
| See [Common User Access for Standard Agent Actions](https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&type=5&language=en_US). |

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">VerifySalesCustomer</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Verify Sales Customer</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.sales_agent_lead_generation_setup.htm&amp;language=en_US" target="_blank">Set up Inbound Lead Generation</a></td></tr></tbody></table>

## Guidelines and Considerations

- Customer verification is optional during inbound lead generation.