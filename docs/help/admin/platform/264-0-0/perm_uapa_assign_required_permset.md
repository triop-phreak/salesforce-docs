---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e91e0cf23510b4f97ee7da4b52e467b2b2bda5403caeaa171c954b624dcdad5a
title: Create a Permission Set with Required Permissions for the User Access and Permissions Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_assign_required_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_assign_required_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7699a92386ad33e09c3065ee976c9f7cd7c33585fab83ab9f049b4f5b630448e
description: Create a permission set to assign to users so that they can use the User Access and Permissions Assistant. These permissions are included in the System Admin standard profile. Users with that profile don’t require access to this permission step.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create a Permission Set with Required Permissions for the User Access and Permissions Assistant

Create a permission set to assign to users so that they can use the User Access and Permissions Assistant. These permissions are included in the System Admin standard profile. Users with that profile don’t require access to this permission step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10674e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10674e56 ">To create permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10674e56 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Click **New**.
3. Enter a label and API name, and then save.
4. On the page for your new permission set, select System Permissions.
5. Click **Edit**.
6. Enable these permissions.
    1. API Enabled
    2. Assign Permission Sets
    3. Customize Application
    4. Manage Custom Permissions
    5. Manage Profiles and Permission Sets
    6. Manage Session Permission Set Activations
    7. View Roles and Role Hierarchy
    8. View Setup and Configuration
7. Save your work.