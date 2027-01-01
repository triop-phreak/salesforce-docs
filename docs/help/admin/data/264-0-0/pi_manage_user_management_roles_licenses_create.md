---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 521856ecde74bec904fcd517142ec5af6e03359587cf38d26143b10ffccba50f
title: Create a Role
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_roles_licenses_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5add6e12f776add3d02f7d3b2318051f1104b21b08bdf8dadee44d1adceaf9b3
description: Create a role to define the exact permissions that users need to perform their jobs. Select the required permissions from a license template, and then assign the new role to users.
products:
  - Data 360
release: "264"
---
# Create a Role

Create a role to define the exact permissions that users need to perform their jobs. Select the required permissions from a license template, and then assign the new role to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d1848e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1848e55 ">To create a role in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1848e55 ">Salesforce Admin Role permission and <span>Apromore</span> Manage Users</td>

          </tr>
        </tbody>
      </table>

Create a role to define the exact permissions that users need to perform their jobs. Select the required permissions from a license template, and then assign the new role to users. Because users can hold multiple roles, their assigned permissions combine across all their active roles.

Standard roles cover common job functions, but they rarely fit the specific needs of every team. Create a custom role to provide a tailored permission set, enforce least-privilege access, manage Permission Set License (PSL) consumption, or align access rights with your organization's unique structure. Custom roles give you exactly the permissions required for a specific job without altering the default standard roles, which you can preserve as a baseline.

1. From the Apromore Portal, go to Settings, and then select **Manage users**.
2. On the User Manager page, click **Roles and Licenses**, and then click **Add role**.
3. Enter a role name.
4. Select a license from the license dropdown.
5. Select all the desired permissions.
6. Click **Save**.