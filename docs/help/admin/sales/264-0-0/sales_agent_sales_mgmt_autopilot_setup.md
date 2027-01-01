---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f51171b10de331ed415be3052251e4fe5110d7385294b58dfc9a505771989d10
title: Set Up Autopilot for Agentforce Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sales_mgmt_autopilot_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_autopilot_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d815444ccaff1a5b6df3a8889a0decd71dad1f892d5e7549406d51df234a835
description: Turn on Autopilot to keep your opportunity and account data current.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Set Up Autopilot for Agentforce Sales Management

Turn on Autopilot to keep your opportunity and account data current.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition.</td></tr></tbody></table>

Autopilot is a set of Agentforce capabilities that reduce manual data entry for your sales team. Turn it on to update account and opportunity fields automatically.

Turn on Momentum to capture the call data that the agent uses to update your fields.

#### See Also

- [Best Practices for Writing Field Update Instructions](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_field_update_instructions.htm&release=264.0.0&type=5 "Pipeline Management and Account Management can keep opportunity or account text fields updated based on data sources, such as notes, voice and video call transcripts, and emails. You can choose to apply the updates autonomously or require a sales rep to approve the suggestions. You control what each update includes, along with its tone and length, by writing output instructions. These suggestions help you write more precise instructions.")

## Turn On Account Field Updates

Keep key account fields current based on available account information.

1. In Salesforce Go, search for and click **Agentforce for Sales**.
2. Confirm that Agentforce is turned on. If it isn't, turn on Agentforce Studio and Einstein Generative AI first.
3. Turn on **Account Management**, then scroll down to **Set Up Autopilot** and click **Manage** next to **Choose Fields to Update**.
4. In the **Autopilot** window, configure your field updates. Click **Configure** next to each field that you want the agent to keep updated, such as Description, Summary, Account Name (Local), Account Number, Account Site, or Einstein Account Tier.
5. For each field, select an update method.
    
    | Update Method | What Happens |
    | --- | --- |
    | Automated | The agent updates the field directly. No review is needed. |
    | User Approved | The agent drafts a change, and a user approves it before it's saved. |
6. In **Instructions for Autopilot** write update instructions that tell the agent what information to capture and how to structure it.
    
    For example, for a Description field: "In a few sentences, list the information known about this account. Explain what the company does, any notable products they sell, and general information, such as company size and location." Click **Show Example** for a reference, and adjust the instructions to fit what's useful for your team. For more instructions for writing field update instructions, see [Best Practices for Writing Field Update Instructions](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_field_update_instructions.htm&release=264.0.0&type=5 "Pipeline Management and Account Management can keep opportunity or account text fields updated based on data sources, such as notes, voice and video call transcripts, and emails. You can choose to apply the updates autonomously or require a sales rep to approve the suggestions. You control what each update includes, along with its tone and length, by writing output instructions. These suggestions help you write more precise instructions.").
7. Click **Next**, then click **Done**.

## Turn On Opportunity Field Updates

Keep key opportunity fields current by using recommendations drawn from call transcripts, emails, and notes.

1. In Salesforce Go, under **Agentforce for Sales**, turn on **Pipeline Management**.
2. Confirm that Agentforce is turned on. If it isn't, turn on Agentforce Studio and Einstein Generative AI first.
3. Scroll down to **Set Up Autopilot** and click **Manage** next to **Choose Fields to Update**.
4. In the **Autopilot** window, configure your field updates. Click **Configure** next to each field you want the agent to keep updated, such as Next Step, Stage, Description, or Opportunity Name.
5. For each field, select **Automated** or **User Approved** for the update method.
6. In **Instructions for Autopilot** write update instructions that tell the agent what information to capture and how to structure it.
    
    For more instructions for writing field update instructions, see [Best Practices for Writing Field Update Instructions](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sales_mgmt_field_update_instructions.htm&release=264.0.0&type=5 "Pipeline Management and Account Management can keep opportunity or account text fields updated based on data sources, such as notes, voice and video call transcripts, and emails. You can choose to apply the updates autonomously or require a sales rep to approve the suggestions. You control what each update includes, along with its tone and length, by writing output instructions. These suggestions help you write more precise instructions.").
7. Click **Next**, then click **Done**.