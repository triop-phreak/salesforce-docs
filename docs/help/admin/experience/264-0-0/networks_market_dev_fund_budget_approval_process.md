---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9194007564c1f3d4261e1bcdaa9f26916248a3e821bf05fbc31bf65982518856
title: Create Approval Workflows for Partner Marketing Budgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_fund_budget_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_fund_budget_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dff15593add3890cc3f14f80b5ca081e8561257d676ae0e47de204d968bd32bf
description: Approval workflows are unique to each organization’s marketing needs and business processes.
products:
  - Experiences
release: "264"
---
# Create Approval Workflows for Partner Marketing Budgets

Approval workflows are unique to each organization’s marketing needs and business processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11232e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11232e70 ">To create processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11232e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Approval workflows should account for how you want to route submitted budgets, how you want to filter and evaluate them, and what notifications you want to send out. A few guidelines for planning your approval workflows:

- Email Templates: Create email templates for each stage of the approval process that you wish to send notifications for.
- Routing: Screen budgets by record type and submit all budgets for approval.
- On Submission: Identify what field values change on the budget on submission, for example the budget status. Decide if the budget record must be locked until it is approved or rejected.
- Evaluation: Decide what qualifies a submitted budget to be considered for approval. Determine any thresholds, filter criteria, and stages you want to filter by.
- Approval: Decide who to route the submitted budget to. Typically, this is an internal user. Decide what happens on approval.
    
    - Send an email notification to the channel account manager.
    - Set a budget expiration date and save the budget approval date for reporting.
- Rejection: Decide what criteria disqualify a budget. Send an email notification to inform them of the rejection. Unlock the budget record so channel account managers can modify and resubmit if necessary.

For detailed instructions, see the [approval workflow](https://help.salesforce.com/articleView?id=extend_click_process.htm&language=en_US) documentation in the Salesforce Help