---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0360432365b7630dc7fcf93ad85c186664fe2b30f8c3b3864188567a470f081b
title: Assign a User a Tableau Next Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_assign_tableau_permset_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c60fe259d76cebdd64310eada61e30d2c998c656c4d1d56c019b1f4f89f3ac6
description: Assign permissions to users based on their level of interaction with Tableau Next capabilities. Each Tableau Next permission set that you assign to a user consumes a license. You can view your license status as you assign permission sets.
products:
  - Tableau Next
release: "264"
---
# Assign a User a Tableau Next Permission Set

Assign permissions to users based on their level of interaction with Tableau Next capabilities. Each Tableau Next permission set that you assign to a user consumes a license. You can view your license status as you assign permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16387e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16387e56 ">To assign Tableau Next permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16387e56 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set, Assign Permission Sets permission</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_important.png)

Important Create users in Salesforce Setup. You can’t add users in the Tableau Next app. To learn about adding users, see [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&language=en_US).

1. **Prerequisite:** Create each user in Salesforce Setup with an Identity Only license or other Salesforce user license “designed for users.” Don’t create users with Salesforce Integration or other system-to-system licenses. For more information, see [Standard User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_available.htm&type=5&language=en_US).
2. In Tableau Next, click **Administration**, and then click **Settings**.
3. Under Manage Users, click **Users**.
4. In the Users pane, click **Add**.
    
    You can view the permissions included in each permission set on the User Management page of Tableau Next Administration.
5. On the Add Users page, click **Provision Existing Users**.
    
    The users who aren’t assigned Tableau Next permission sets are listed.
6. Select the users that you want to assign Tableau Next licenses to, and click **Next**.
7. Select the user that you want to assign permission sets to. You can select multiple users if you want to bulk assign the same permission set to a set of users.
    1. Click **Assign Permission Set** to specify a Tableau Next permission set to the user(s) you selected.
        
        You can view your license status as you assign permission sets.
    2. Review the assignments, and click **Next**.
8. Review your changes, and then click **Add Users**.

For more information about licensing and capabilities, see [Tableau Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&release=264.0.0&type=5 "Each user that interacts with Tableau Next requires a license and a permission set. Each Tableau Next license maps to one or more standard permission sets that allow different levels of interaction with Tableau Next capabilities.").

- **[Assign Unmetered Tableau Next Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_unmetered.htm&release=264.0.0&type=5)**  
    To enable unmetered Tableau Next usage, assign an unmetered Tableau Next license to your users. You can assign permission sets and licenses within Tableau Next or create custom permission sets and assign them within Setup.
- **[Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&release=264.0.0&type=5)**  
    Each user that interacts with Tableau Next requires a license and a permission set. Each Tableau Next license maps to one or more standard permission sets that allow different levels of interaction with Tableau Next capabilities.

#### See Also

- [_Salesforce Help_: View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&language=en_US)