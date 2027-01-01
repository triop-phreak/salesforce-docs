---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d99c0cf97f9cf56ec0c48f50e7126e16137bb793ea05aabcbc0a8985cc21125c
title: Set Capacity for Shifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_capacity_for_shifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_capacity_for_shifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0d609d1952f90b91bbbd1b5def2ce1da9a5def86ec6cdd6ea2b68d16ab286ad
description: For each shift, set the number of appointments that can be booked for a particular work type.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Capacity for Shifts

For each shift, set the number of appointments that can be booked for a particular work type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57864e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57864e66 ">To view, create, and update shifts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57864e66 ">View, create, and edit on Shifts, Service Territories, Service Resources, Service
              Territory Memberships </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, click **Shifts**.
2. Select the shift that you want to edit.
3. Click **Related** and edit the Shift Work Topic that you want to set capacity for.
4. In Maximum Appointment Capacity, set the maximum number of appointments that can be scheduled.
5. Edit the capacity for other shift work topics, but make sure that the total capacity for all shift work types doesn’t exceed the overall capacity of the shift.
6. Save your changes.