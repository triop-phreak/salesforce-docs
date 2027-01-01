---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 756ed0b42448afff5f6bccdd7ea932fdb5d7a495ef718b5d91fd6c515f37bc0d
title: Add a Flow Automation to a Cadence Builder Classic Step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_cadences_create_add_flow_to_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_cadences_create_add_flow_to_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7679e68f56be78debac94bac1f8e983c34f52f7988b6024efb2c8013346a4659
description: You can execute a flow each time a rep completes a cadence step by adding a flow to the cadence step in Cadence Builder Classic. For example, you can update a contact owner, lead path, or opportunity stage.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add a Flow Automation to a Cadence Builder Classic Step

You can execute a flow each time a rep completes a cadence step by adding a flow to the cadence step in Cadence Builder Classic. For example, you can update a contact owner, lead path, or opportunity stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38348e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38348e80 ">To create sales cadences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38348e80 ">
              <p>High Velocity Sales Cadence Creator</p>
              <p>OR</p>
              <p style="margin-bottom:0;">High Velocity Sales Cadence Creator
                Included</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Cadence Builder Classic, open the step where you want to add a flow. The step must be an action step, such as an email, call, LinkedIn, or screen flow step.
2. Enter the flow name in the Flow Automation field.
    
    You can only add flows that are based on the Cadence Autolaunched Flow process type.

In Flow Builder, three cadence flow templates are included with Sales Engagement.

- Update Contact Owner: Update the contact and account owner to the current cadence target assignee.
- Update Lead Path: Update the lead status to Contacted.
- Update Opportunity Stage: If the related opportunity stage name is Prospecting, update it to Qualification.

To use a flow template, first clone it. Use the clone in cadences. You can also modify the clone if needed.