---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca7bfcaccdf9c9d937ce64fc30d37184d4e3e3793f27748707569b75e48fecc4
title: Get MDF Information from Your Partner Success Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_get_mdf_information_from_partner_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_get_mdf_information_from_partner_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 091aa5062b959ac1f0cdc7630c289ad92dc186a1142d3e142dd03819056c498b
description: Ask your Partner Success Agent about allocated, committed, available, and expiring market development funds (MDF) as you plan marketing activities.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Get MDF Information from Your Partner Success Agent

Ask your Partner Success Agent about allocated, committed, available, and expiring market development funds (MDF) as you plan marketing activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires the Partner Ecosystem Management add-on and Salesforce Foundations or Agentforce Flex Credits</td></tr></tbody></table>

Your Partner Success Agent provides current information about your market development funds in a conversation. Ask a natural-language question, such as How much budget do I have left for Q3? The agent retrieves information from your partner fund allocation and partner fund request records and provides a summary. The response reflects the data available when you ask the question.

Depending on your records, the summary includes:

- Total allocated MDF: The original amount assigned to you for the period.
- Committed funds: Funds associated with approved requests that haven't been paid.
- Available balance: The amount that remains available to spend.
- Expiring funds: Funds that are approaching their expiration date. The agent warns you when funds expire soon, such as within 30 days.

Use the breakdown to understand your remaining balance and the funds that are already committed. Your Salesforce admin can tell you which supported messaging channels are available for your Partner Success Agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_note.png)

Note To get MDF information, ask your Salesforce admin to add the partner MDF skill to your existing Partner Success Agent if the skill isn't already available.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_example.png)

Example

You ask, How much budget do I have left for Q3? The agent summarizes your total Q3 allocation, the amount committed to approved requests, and your available balance. If part of the allocation expires soon, the response also identifies the expiring amount.