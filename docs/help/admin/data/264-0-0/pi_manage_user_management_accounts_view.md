---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a90b7b86f4c0eac43ce831a3c68d25f8be9840d2e116ca3c5487951333d0a25
title: View User Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_accounts_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_accounts_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91852fa790560148579d5845de0b783c85a2fe8c95164affcc4edd2a16b3cde5
description: Check a user's username, roles, assigned groups, license, and status on the Users page in Apromore User Manager. Filter and search the list to confirm who has access and what that access includes.
products:
  - Data 360
release: "264"
---
# View User Information

Check a user's username, roles, assigned groups, license, and status on the Users page in Apromore User Manager. Filter and search the list to confirm who has access and what that access includes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25724e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25724e58 ">To view user account information in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25724e58 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

The User Manager page displays a list of users. At the top of the page, summary tiles show the total number of Users. The user list shows the Username, Role, Group, Created, and Last activity for each user. When a user has more than one role, the Role column and the user's side panel list all assigned roles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Deactivated users appear in the list of users with a **(deactivated)** suffix on their username. Their row is greyed out but remains selectable, and the action buttons are unavailable for a deactivated user.

![The Users page of the User Manager, showing summary tiles for users, active users, and inactive users; a list of users with their roles, groups, creation dates, and last activity; a tooltip that lists all roles of one user; and the search field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/user_manager_users_page.png)

1. From Apromore Portal, go to Settings, and then select **Manage users**.
2. On the User Manager page, click **Users**.
3. To view user details such as username, role, group, and last activity of the user, click on the user row.
4. To search for specific users, use the search field.