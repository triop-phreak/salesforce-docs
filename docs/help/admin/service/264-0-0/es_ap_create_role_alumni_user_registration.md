---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: babb6be92132f4f40466ed52d11cf344d011b3a299485bb9e0002cdddedf8b94
title: Create a Role for Alumni User Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_ap_create_role_alumni_user_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_ap_create_role_alumni_user_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99bfb63c92de8c5042eabf8c30f96399f958c12419b3dd80aa45e49ee90f4afd
description: Create a role and assign it to the admin user. With the role assigned, you can add the Customer Community Plus Add-On license to the org.
products:
  - Service Cloud
release: "264"
---
# Create a Role for Alumni User Registration

Create a role and assign it to the admin user. With the role assigned, you can add the Customer Community Plus Add-On license to the org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176579e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176579e55 ">To view roles and role hierarchy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176579e55 ">View Roles and Role Hierarchy</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176579e55 ">To create, edit, and delete roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176579e55 ">Manage Roles</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176579e55 ">To assign users to roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176579e55 ">Manage Internal Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176579e55 ">To edit users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176579e55 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. Create a role, and give it a name—for example, CEO.
    
    See [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&language=en_US).
2. Assign the role to an Admin User.
    
    See [Edit Users](https://help.salesforce.com/s/articleView?id=platform.editing_users.htm&language=en_US).