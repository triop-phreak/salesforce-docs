---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2d4abac251856438e67c817e7432abc0f1295de70c7c0b02d7dd99e1ee857a2
title: Assign a Permission Set to Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_assign_a_permission_set_to_portal_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_a_permission_set_to_portal_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83fb2bd7432d87adabf73094d24e5c10e41c19fc1cf5071e97ea41fa746bba83
description: Create and assign a permission set for portal users to grant the license and permissions they need to access the Financial Services Client Portal.
products:
  - Financial Services
release: "264"
---
# Assign a Permission Set to Portal Users

Create and assign a permission set for portal users to grant the license and permissions they need to access the Financial Services Client Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d238003e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d238003e57 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d238003e57 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d238003e57 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d238003e57 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **New**.
3. Provide a name for the permission set, for example Customer Access.
4. For License, select **Financial Services for Customer Community**, and then save your changes.
5. From Setup, in the Quick Find box, enter Users, and then select **Users**.
6. Click a user who’s assigned one of the customer community profiles.
7. In Permission Set Assignments, click **Edit Assignments**.
8. From Available Permission Sets, select the permission set that you created and an appropriate user profile permission set.
    
    For example, if the customer user profile is Customer Community, select Financial Services For Customer Community as the user profile permission set.
9. Click **Add**.
10. Save your changes.