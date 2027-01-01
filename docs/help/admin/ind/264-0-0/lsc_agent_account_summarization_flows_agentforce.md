---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fac33030335d6218d1721bd0896472e52ad4b9fe80c989fa41e7aa601ef6e9ad
title: Account Summarization Flows for Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_agent_account_summarization_flows_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_flows_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ab1460231223680337feefb2e07b105fa36c3b9582b29d7393b8569a992e410
description: The Generate Healthcare Provider Summary agent action invokes the Generate Account Summary flow, which determines if an existing summary record exists and if the existing summary record captures the latest updates in an account. If there are no summary records or if the account record has updates that haven't been summarized, the flow retrieves the latest summary details.
products:
  - Life Sciences
release: "264"
---
# Account Summarization Flows for Agentforce

The Generate Healthcare Provider Summary agent action invokes the Generate Account Summary flow, which determines if an existing summary record exists and if the existing summary record captures the latest updates in an account. If there are no summary records or if the account record has updates that haven't been summarized, the flow retrieves the latest summary details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud for Customer Engagement Add-on license, Agentforce for Life Sciences Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder. Also available with Einstein GPT Trust and Genie Data Platform Starter add-on licenses.</td></tr></tbody></table>

| Flow | Definition |
| --- | --- |
| Generate Account Summary | Generates the summary of a healthcare professional’s account by calling a flow that returns the latest summary of the account for users of a specified territory. |