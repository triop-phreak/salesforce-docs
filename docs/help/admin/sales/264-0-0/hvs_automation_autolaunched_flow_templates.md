---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bba1442d95eeb0be857835c16ecb3380cf836e119df85c3a9057b7bd6081825
title: Add Automation to Common Tasks with Standard Autolaunched Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_automation_autolaunched_flow_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_automation_autolaunched_flow_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d82f228a0186a50c99c8e48e9293a92d8135e9adfc6efa08cdfac255c347ac7a
description: A standard autolaunched flow type is designed to run automatically and perform common tasks. For example, when lead records update, you can automatically remove a lead from a cadence.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add Automation to Common Tasks with Standard Autolaunched Flows

A standard autolaunched flow type is designed to run automatically and perform common tasks. For example, when lead records update, you can automatically remove a lead from a cadence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142389e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142389e80 ">To create cadences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142389e80 ">
              <p>Sales Engagement Cadence Creator (Enterprise Edition)</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Sales
                Engagement Cadence Creator Included (Performance and Unlimited
                Editions)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142389e80 ">To create and edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142389e80 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. In Flow Builder, click **New Flow**.
2. Click **Autolaunched Flow**.
3. Choose the cadence step flow template that you want to work with.
4. Clone the template and customize its elements to fit your business.

With Sales Engagement, Flow Builder includes these autolaunched flow templates. Activate Flow templates before cloning them.

- Remove Lead from Cadence on Opt-Out: Removes a lead from all cadences when either the lead record DoNotCall field or HasOptedOutOfEmail field is set to true. This flow requires that the HasOptedOutOfEmail and DoNotCall fields on lead are visible to your Sales Engagement users. This flow only runs when the value of either of these fields changes from false to true.
- Remove Unqualified Lead: When the lead's status changes to Unqualified, removes the lead from all cadences and sets the Completion Disposition to Disqualified. This flow requires that "Unqualified" is an active status.