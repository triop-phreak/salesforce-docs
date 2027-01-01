---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18472b7838b0629363f9d90bd2bebd30364f74ff3f806afb5ccfe2484a50f619
title: Assign Permission Sets to Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_comp_mgmt_create_and_assign_permission_sets_for_portal_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_comp_mgmt_create_and_assign_permission_sets_for_portal_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38df3a079727fa451ceb267af82d3b235cc0e726550b79a4244e03b01bc8dc5c
description: To let your customers access the complaint intake process on the Financial Services Client Portal, create and assign relevant user permissions.
products:
  - Financial Services
release: "264"
---
# Assign Permission Sets to Portal Users

To let your customers access the complaint intake process on the Financial Services Client Portal, create and assign relevant user permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114306e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114306e60 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114306e60 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114306e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114306e60 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Create a permission set.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Provide a name for the permission set, for example, Runtime Access for Self-Service Process.
    4. For License, select **OmniStudio Runtime for Communities**, and then save your changes.
    5. Under System, click **System Permissions**, and then click **Edit**.
    6. Select **Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform**, and then save your changes.
2. Assign permission sets.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click a user who’s assigned one of the customer community profiles.
    3. In Permission Set Assignments, click **Edit Assignments**.
    4. From Available Permission Sets, select the permission set that you created and an appropriate user profile permission set.
        
        For example, if the customer user profile is Customer Community, select Financial Services For Customer Community permission set.
    5. Click **Add**.
    6. Save your changes.