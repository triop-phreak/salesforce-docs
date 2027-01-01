---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3974c3273aa76de7d2ef4a8f35f7745da28585fc1a4344be9b6f16789470f18b
title: Assign the Salesforce Console User Permission Set to Sales Console Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console2_enable_sales_console_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console2_enable_sales_console_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 694715889f323f0c424d290b012e2f90f6dfde6bfa9164639e46302ae5ce11dc
description: After you’ve assigned the “Sales Console User” permission set license to users, assign users to the “Salesforce Console User” permission set.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Assign the Salesforce Console User Permission Set to Sales Console Users

After you’ve assigned the “Sales Console User” permission set license to users, assign users to the “Salesforce Console User” permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11897e41">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11897e41 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11897e41 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Select **Salesforce Console User**. This standard permission set is already created for you and comes with the Sales Console permission set license.
3. Click **Manage Assignments** and assign users to the permission set.

You can also choose to clone the “Salesforce Console User” permission set instead and assign Sales Console users to the clone instead.

#### See Also

- [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US)
- [Set Up Sales Console in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_setting_up_salesconsole.htm&release=264.0.0&type=5 "To enable a console for the first time, contact Salesforce then assign users the correct permission set license and user permissions.")
- [Standard Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_standard.htm&type=5&language=en_US)