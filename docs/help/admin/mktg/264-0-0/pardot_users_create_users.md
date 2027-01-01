---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc8aa0a8e1a14cd61f132056dfe1fe6a2ad36c70a3b66cdb9f21f3155a8dd65e
title: Create Account Engagement Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_users_create_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_users_create_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 615052c9fca66c098fd4f2d2d1dfa0acd8ea7dba9cfa3f63aef96241ce536dd7
description: If you don’t use Salesforce User Sync to manage users, you can create users in Account Engagement. To access the app, users must be linked to a Salesforce user and have Salesforce single sign-on (SSO) enabled. Before you add Account Engagement users, verify that they have Salesforce credentials.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create Account Engagement Users

If you don’t use Salesforce User Sync to manage users, you can create users in Account Engagement. To access the app, users must be linked to a Salesforce user and have Salesforce single sign-on (SSO) enabled. Before you add Account Engagement users, verify that they have Salesforce credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15886e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15886e65 ">To create a user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15886e65 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

To simplify user management, we recommend using Salesforce User Sync. When Salesforce User Sync is set up for your business unit, you create and manage users in Salesforce.

1. Open the Users page. Select **Admin** (**Account Engagement Settings** in the Lightning app), and then **User Management** | **Users**.
2. Click **\+ Add User**.
3. Enter the user’s first and last name.
4. Enter the user’s unique email address. The email address must be unique across all Account Engagement business units.
5. Select a Salesforce user.
6. To ensure that the user can access Account Engagement, select **Use Salesforce single sign-on**.
7. Choose a user role.
8. When you’re done, click **Create User**.

#### See Also

- [Account Engagement User Roles](https://help.salesforce.com/s/articleView?id=mktg.pardot_user_roles.htm&release=264.0.0&type=5 "A user role defines which features and data a user has access. Choose a default or custom role when you create a user.")