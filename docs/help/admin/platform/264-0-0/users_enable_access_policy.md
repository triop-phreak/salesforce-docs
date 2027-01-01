---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a0f7af3eca557ebb7f62cbbb634b35bf2c7140f8f72663309693d939e2c594c
title: Enable User Access Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_enable_access_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_enable_access_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dcd167750e95deeceddc616da5a9707e280d70e061155ec02d0ab2900d9d7d4
description: User access policies allow you to automate and migrate your users’ assignments to access mechanisms, including managed package licenses, permission sets, and permission set licenses.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Enable User Access Policies

User access policies allow you to automate and migrate your users’ assignments to access mechanisms, including managed package licenses, permission sets, and permission set licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58105e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58105e66 ">To enable User Access Policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58105e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter User Management Settings, and then select **User Management Settings**.
2. Enable **User Access Policies**. The Enhanced Interface for User Access Policies setting is enabled automatically. We recommend that you keep this setting enabled.
    
    If Salesforce enabled user access policies for you before the Summer ’23 release, you must enable this feature again on the User Management Settings page.

#### See Also

- [User Access Policies](https://help.salesforce.com/s/articleView?id=platform.perm_user_access_policies.htm&release=264.0.0&type=5 "With user access policies, you define aggregated access for your users in a single operation. Automate your users’ assignments to permission set licenses, permission sets, permission set groups, package licenses, queues, and public groups. You can create policies that grant or remove access whenever users are created or updated, or in a one-time manual migration.")