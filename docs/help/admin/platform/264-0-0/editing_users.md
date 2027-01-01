---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5858502f265e7a7d710cb3e87f9cb6f7e791021c4dcbd05f3e2acaceeef758e5
title: Edit Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/editing_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.editing_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f5fed1d7bd07dfd025666b332d1f75ba708e61de12bffd25c5a7edba9c06bf8
description: To change a user's details—such as username, profile, role, or contact information—edit the user account.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Edit Users

To change a user's details—such as username, profile, role, or contact information—edit the user account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52967e88">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52967e88 ">To edit users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52967e88 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Update the department of user Iris Thomas to ‘Sales.’” For more information, see [User Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_management.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Users, then select **Users**.
2. Click **Edit** next to a user’s name.
3. Change the settings as needed.
    
    If you change the user's license, only licenses with remaining seats are displayed. The user license determines which profiles are available for the user.
4. Click **Save**.

#### See Also

- [Considerations for Editing Users](https://help.salesforce.com/s/articleView?id=platform.users_edit_considerations.htm&release=264.0.0&type=5 "Be aware of these behaviors when editing users.")
- [User Fields](https://help.salesforce.com/s/articleView?id=platform.user_fields.htm&release=264.0.0&type=5 "The fields that comprise the Personal Information and other personal settings pages describe a user.")
- [Delete Users](https://help.salesforce.com/s/articleView?id=platform.deactivating_users.htm&release=264.0.0&type=5 "While you can’t completely delete a user, you can deactivate a user’s account so they can’t log in to Salesforce.")
- [Reset Passwords for Your Users](https://help.salesforce.com/s/articleView?id=xcloud.resetting_and_expiring_passwords.htm&type=5&language=en_US)
- [Unlock Users](https://help.salesforce.com/s/articleView?id=platform.users_unlock.htm&release=264.0.0&type=5 "Users can be locked out of their org when they enter incorrect login credentials too many times. Unlock users to restore their access.")
- [Licenses Overview](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&release=264.0.0&type=5 "To enable specific Salesforce functionality for your users, you must choose one user license for each user. To enable more functionality, you can assign permission set licenses and feature licenses to your users or purchase usage-based entitlements for your organization.")