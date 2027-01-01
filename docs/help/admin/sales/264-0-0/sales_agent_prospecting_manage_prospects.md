---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9fd209d34d212fa35c84eff05abb70028b6e628b91024c0e56b9b5caedf3c9e
title: Manage Agent-Generated Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_prospecting_manage_prospects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_manage_prospects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a20a25aa24d6f1822b55098026610b17298193f6a87afd89d9776b60770ebd05
description: Use the Prospecting page to review agent-generated summaries and recommendations for each prospect, then approve or reject them.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Manage Agent-Generated Prospects

Use the Prospecting page to review agent-generated summaries and recommendations for each prospect, then approve or reject them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or in Agentforce 1 Sales and Industry Editions where included. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6598e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6598e74 ">To manage agent-generated prospects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6598e74 ">
              <p>Sales Agentic Prospecting permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Prospecting Agents Manager permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

The Prospecting page shows only qualified prospects that have an email address or a callable phone number.

1. Click the **Prospecting** tab to view the Prospecting page. If the tab isn't visible, in App Launcher, enter Prospecting in the search box, and then select **Prospecting**.
2. Click **Review** to view the agent-generated summary.
3. Manage the generated prospects with the action icons or click either **Approve** or **Reject** in the agent-generated summary panel.
    
    | Option | Result |
    | --- | --- |
    | Approve | Approves the prospect. |
    | Approve and add to cadence | Approves the prospect and assigns it to a Sales Engagement Cadence. |
    | Approve and assign to an agent | Approves the prospect and assigns it to an Engagement Agent. |
    | Reject | Rejects the prospect. |
4. (Optional) Enter feedback in the feedback column to explain why you approved or rejected the prospect.

#### See Also

- [Agentforce Lead Nurturing](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_parent.htm&release=264.0.0&type=5 "Use the Agentforce Engagement template to scale your sales team, accelerate growth, and maximize your pipeline by nurturing prospects 24/7 via email with an AI-powered sales agent. Agentforce Engagement works new or updated leads, contacts, and person accounts automatically, sending customized intro emails to each prospect, responding to replies, answering questions, and connecting qualified leads with sales reps.")
- [Sales Engagement Cadences](https://help.salesforce.com/s/articleView?id=sales.high_velocity_sales_cadences.htm&language=en_US)