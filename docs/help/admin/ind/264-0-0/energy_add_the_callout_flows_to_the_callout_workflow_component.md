---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 125907bc03769e9d7adf0e25582360b9d26ee0891fba56ed6bb3048db1fd3eb2
title: Add the Callout Flows to the Callout Workflow Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_add_the_callout_flows_to_the_callout_workflow_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_add_the_callout_flows_to_the_callout_workflow_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7da928e493784023c7cf53f920e4f3aa73e3c03474a671318f4ff0a463abdb64
description: Help dispatchers launch emergency callouts by adding your active flow to the page layout.
products:
  - Energy and Utilities
release: "264"
---
# Add the Callout Flows to the Callout Workflow Component

Help dispatchers launch emergency callouts by adding your active flow to the page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d23428e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23428e72 ">To configure Lightning record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23428e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open a resource callout record,
2. Click the Setup gear icon, and select **Edit Page**.
3. Select the callout roster component on the canvas.
4. Enter the API name of these activated flows in the component properties.
    
    - Initiate Callout
    - Generate Call Out Roster
    - Call Out Rank Resources
5. Save your changes.
6. Activate your record page.