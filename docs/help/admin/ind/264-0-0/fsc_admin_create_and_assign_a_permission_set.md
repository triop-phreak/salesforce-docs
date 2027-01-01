---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fc82ff5fcd343fad85ec57c3457e034fceaec1ed16fb2789752bbd5bbe2679a
title: Create and Assign a Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_and_assign_a_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_and_assign_a_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74597056528d55d7b1f2d5da3b865a8967bb420dfa5e950f4ff164bc8ac5a8ec
description: Create and assign a permission set for portal users to grant the license and permissions they need to schedule and manage appointments in the Financial Services Client Portal.
products:
  - Financial Services
release: "264"
---
# Create and Assign a Permission Set

Create and assign a permission set for portal users to grant the license and permissions they need to schedule and manage appointments in the Financial Services Client Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where Financial Services Cloud license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157690e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157690e54 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157690e54 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157690e54 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157690e54 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Create a permission set.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Provide a name for the permission set, for example Appointment Access.
    4. For License, select **Salesforce Scheduler**, and then save your changes.
    5. Click **System Permissions**.
    6. Edit the system permissions and enable the **Let a user be included in appointments in Salesforce Scheduler** permission.
    7. Save your changes.
2. Assign a permission set.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click a user who’s assigned one of the customer community profiles.
    3. In Permission Set Assignments, click **Edit Assignments**.
    4. From Available Permission Sets, select the permission set that you created and an appropriate user profile permission set.
        
        For example, if the customer user profile is Customer Community, select Financial Services For Customer Community as the user profile permission set.
    5. Click **Add**.
    6. Save your changes.