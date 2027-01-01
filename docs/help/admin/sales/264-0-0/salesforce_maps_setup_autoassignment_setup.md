---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2615c0078c88fb84db0c5261316f7b2d506537c8a1f3f0f853559a47498812ff
title: Set Up Auto Assignment in Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_autoassignment_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_autoassignment_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f73aa43fd3501bc54faee3085270c7c8b588f3d7ebc2796362b892c6e95f97a2
description: Create an assignment plan with rules that route records to users based on geographic criteria.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Set Up Auto Assignment in Salesforce Maps

Create an assignment plan with rules that route records to users based on geographic criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7609e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7609e74 ">To configure Salesforce Maps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7609e74 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Find the Salesforce Maps package, and then click **Configure**.
3. On the **Auto Assignment** tab, create an assignment plan and give it a name.
4. Add rules to route records to users based on geographic criteria (for example, the territory shape that a record falls in).
5. Select the target object, and map the address fields that the rule evaluates.
6. Activate the plan, and then save.

Records that match the plan's rules are assigned to the corresponding users.

To assign records on a schedule or in bulk, run assignments as a batch (see _Salesforce Help_: Schedule and Run Record Assignments). To trigger assignments from custom automation, use the `AssignRecords` global method in the Salesforce Maps Developer Guide.