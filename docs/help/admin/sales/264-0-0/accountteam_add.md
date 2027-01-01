---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 603371eb6579b270f30bf6cf4b8da44fa29ef1cff602aafb4f851619d040aaed
title: Working with Teams on Your Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/accountteam_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.accountteam_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c9d5525fb84bd745a962a6a83e00e38adc9b09377c6272be1816ca2af836d71
description: If your Salesforce admin has enabled account teams, the Account Team related list appears on each account. You can add, edit, or remove team members.
products:
  - Sales Cloud
release: "264"
---
# Working with Teams on Your Accounts

If your Salesforce admin has enabled account teams, the Account Team related list appears on each account. You can add, edit, or remove team members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21323e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e70 ">To add, edit, or remove account team members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e70 ">
              <p>Read on users</p>
              <p>AND</p>
              <p>Edit on accounts</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Account owner or a user
                above the owner in the role hierarchy </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e70 ">To view accounts as a team member:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e70 ">Read on accounts</td>

          </tr>
        </tbody>
      </table>

If you don’t see the Account Team related list, ask your Salesforce admin to turn on account teams.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note When account ownership changes, some account team members are removed based on who added the account team members. Team members added by users with group-based access are removed from the team, even if the **Keep account team** option is selected. Only team members added by the account owner, by a user above the account owner in the account owner’s direct hierarchy chain, by a Salesforce admin, or by a user with Modify All permissions are kept on the team when the original account owner changes.

## Add, Edit, or Remove Team Members

- To add a team member, in the Account Team related list on an account, click **Add Team Members**. Click **Add Default Team** to add a default account team.
- To remove team members in Lightning Experience and the Salesforce mobile app, use the **Remove All Members** action. In Salesforce Classic, use the **Delete All** button on the related list.
- If you remove an account team member with opportunity splits, also remove the member from the opportunity teams on open opportunities related to the account.

## Permissions for Adding, Editing, and Removing Team Members

- Experience site users can’t add, edit, or remove team members.
- Users in a public group that have edit access to an account granted via a sharing rule can add and remove team members.

## Give a Team Member Access to the Account

- You can view each team member’s access level with the **Team Member Access** action.
- A member’s access level can be read and write or read only, but it’s at least equal to the default account sharing access.
- The **Team Member Access** action isn’t available in the Salesforce mobile app.

## Specify a Member’s Role on the Account

- A user can have only one team member role. For example, a member can be the account manager or an executive sponsor.
- Account teams and opportunity teams share available team member roles.
- You can edit information about a team member on the user’s detail page.

## Work with Default Account Teams

- Add your default account team. Your default account team includes the users you normally work with on accounts.
- Add your default team to all your accounts automatically or to one account at a time.
- Changes that you make to one account’s account team don’t affect your default account team or the teams on your other accounts.

#### See Also

- [Set Up and Manage a Default Account Team](https://help.salesforce.com/s/articleView?id=sales.accountteam_default.htm&release=264.0.0&type=5 "Set up a default team of coworkers you typically work with on accounts, with a role for each member and special access to your accounts. If you don’t see the Account Team related list, ask your Salesforce admin to turn on account teams.")