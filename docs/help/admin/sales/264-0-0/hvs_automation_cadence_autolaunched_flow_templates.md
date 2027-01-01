---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2df7e65351fb79b61f70f83420b849cdaaaf79cd18f7b6c87fb28f8a791dfbbc
title: Run Flows After Cadence Steps with Cadence Autolaunched Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_automation_cadence_autolaunched_flow_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_automation_cadence_autolaunched_flow_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b41eb5e608c2e398490bcb92d611924051320e60e4202b0999e276532ad8610c
description: When you build a cadence, you can run a flow as part of an action step such as a call or email. Perform key actions, such as updating the lead path or opportunity stage, when reps complete the step for a target. Managers can add flows to cadence steps in the Cadence Builder. Salesforce admins and developers can use the Cadence Autolaunched Flow process type to create flows triggered after cadence steps, or use the included flow templates to get started.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Run Flows After Cadence Steps with Cadence Autolaunched Flows

When you build a cadence, you can run a flow as part of an action step such as a call or email. Perform key actions, such as updating the lead path or opportunity stage, when reps complete the step for a target. Managers can add flows to cadence steps in the Cadence Builder. Salesforce admins and developers can use the Cadence Autolaunched Flow process type to create flows triggered after cadence steps, or use the included flow templates to get started.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170398e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170398e80 ">To create cadences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170398e80 ">
              <p>Sales Engagement Cadence Creator (Enterprise Edition)</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Sales
                Engagement Cadence Creator Included (Performance and Unlimited
                Editions)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170398e80 ">To create and edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170398e80 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

To create your own screen flows for cadence steps, use the Cadence Autolaunched Flow process type, or use one of the included flow templates based on that type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Cadence autolaunched flows can't call Apex actions.

1. In Flow Builder, click **New Flow**.
2. Click **Cadence Autolaunched Flow**.
3. Choose the cadence autolaunched flow template that you want to work with.
4. Clone the template and customize its elements to fit your business.

With Sales Engagement, Flow Builder includes three cadence autolaunched flow templates. Activate Flow templates before cloning them.

- Update Contact Owner: Update the contact and account owner to the current cadence target assignee. This flow sets the owner of the associated contact and account records to the owner of the action cadence tracker record that is passed into the flow.
- Update Lead Path: Updates the lead's status to Contacted. The Status field on leads is a dynamic picklist, so your company can use its own Status values. The flow template sets the status to Contacted. If your Status picklist doesn't include that value, the flow fails. To update the Status to another value, in Flow Builder, edit the Update Lead Status element.
- Update Opportunity Stage: If the target's related opportunity Stage Name is Prospecting, update it to Qualification. The StageName field on opportunities is a dynamic picklist, so your company can use its own StageName values. The flow template checks for a value of Prospecting and sets the value to Qualification. If your StageName picklist doesn't include those values, the flow fails. To check for a different value, in Flow Builder edit the StageName filter value in the Get Opportunity Record element. To set the StageName to a different value, edit the Update Opportunity Stage element to use a StageName value that suits your business.