---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 205369d78b7ead034fa129255218b8c1826a3df9729aca6973863a85726a64ac
title: Create Approval Workflows for Deal Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_deal_reg_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_deal_reg_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de56a0f3fe356db8c054cd98d906f1477fee5b54df54fa614bf41b02c06aff6f
description: Approval workflows are unique to each organization’s sales needs and business processes.
products:
  - Experiences
release: "264"
---
# Create Approval Workflows for Deal Registration

Approval workflows are unique to each organization’s sales needs and business processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40444e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40444e70 ">To create processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40444e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Approval workflows should account for how you want to route submitted deals, how you want to filter and evaluate them, and what notifications you want to send out. A few guidelines for planning your approval workflows:

- Email Templates: Create email templates for each stage of the approval process that you to send notifications for.
- Routing: Screen leads by record type and submit all registered deals for approval.
- On Submission: Identify what field values change on the lead record on submission, for example the lead status. Decide if the lead record must be locked until it is approved or rejected.
- Evaluation: Decide what qualifies a submitted lead to be considered for deal registration. Determine any thresholds, filter criteria, and stages you want to filter by.
- Approval: Decide who to route the submitted deal to. Typically, this is the channel manager. Decide what happens on approval.
    
    - Change the Lead Status to approved.
    - Convert the lead to an opportunity.
    - Send an email notification to the partner user.
    - Set a deal expiration date and save the deal approval date for reporting.
    - Extend any margins or discounts that you might offer to the partner on successful closure.
- Rejection: Decide what criteria disqualify a lead. Set the Lead Status to rejected. Send an email notification to inform them of the rejection. Unlock the lead record so partners can modify and resubmit if necessary.

For detailed instructions, see the [approval workflow](https://help.salesforce.com/articleView?id=extend_click_process.htm&language=en_US) documentation in the Salesforce Help