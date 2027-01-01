---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4ed9960184f4550e66ca72f33922621473c7608a34fda7a8cc1a5901b373201
title: Give External Users Access to Manage Other Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_external_managed_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_external_managed_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82974cb1d502e204da87a41e960c3a23be25aa47bc3606f874f6de0b37219e66
description: Authorize external users to manage permission sets for other users, reset passwords, activate, deactivate, or add members to other accounts. With the Account Switcher component, external users can easily access the other accounts.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Give External Users Access to Manage Other Accounts

Authorize external users to manage permission sets for other users, reset passwords, activate, deactivate, or add members to other accounts. With the Account Switcher component, external users can easily access the other accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46356e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46356e66 ">To create, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46356e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46356e66 ">To view accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46356e66 ">Read access on Accounts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46356e66 ">To manage other external users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46356e66 ">Delegated External User Administrator permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46356e66 ">To access Target account information:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46356e66 ">Read access to the Target account.</td>

          </tr>
        </tbody>
      </table>

Configure an external managed account to allow an external user to manage another account. An external managed account designates a managing user, the target account that they can manage, and the type of access they’re authorized to on the target account.

![Configure external managed account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_switcher_configure.png)

After the managing user receives access to an account, the Account Switcher component gives them easy access to their target accounts. When using the Account Switcher component, the managing user can switch from their account to the target account’s site by clicking their user profile and selecting Account Switcher.

![Account Switcher menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_switcher_menu.png)

A Switch Account window opens and a list of all their target accounts appears. A blue check mark indicates the account that the managing user is on. (My Account) indicates the account of the managing user.

![Switch Accounts modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_switcher_modal.png)

After clicking a target account name, managing users are automatically redirected to the target account’s site.

![Target account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_switcher_target.png)

If you’re using other components that track account IDs, you can use the {!CurrentUser.effectiveAccountId} as the Account Id value. This value shows the data of the account that is being switched to. For example, the Related Record list component shows the Members list on the Account Management page and uses {!CurrentUser.effectiveAccountId} by default in the Parent Record Id field. When a managing user uses the Account Switcher component to access a target account, the information on the Account Management page switches to the context of the target account.

You can also drive new behavior based on the account switcher by creating custom components by using {!CurrentUser.effectiveAccountId} as the Account Id value

1. Add the External Managed Account related list to the Account page.
    1. From the Object Manager, in the Quick Find box, enter Account.
    2. Select **Account** | **Page Layouts** | **Account Layout**.
    3. Click the **Related List** button, and drag the External Managed Account related list to the page.
    4. Go to the External Managed Account related list, and click the wrench icon to open the related list properties menu.
    5. Under Columns, add **Authorized Access** to the Selected Fields box, and click **OK**.
        
        Access is only available for Experience Builder sites.
    6. Save your changes.
2. Configure the external managed account.
    1. From the user’s account record, scroll down to the External Managed Accounts related list.
    2. Click **Configure**.
    3. In the User field, enter the user’s name. This user can switch between their account and the target account and view all contacts associated with the account.
    4. In the Target Account field, enter the name of the account that’s being managed and switched to.
3. Authorize the managing user to reset passwords, add members, and activate or deactivate members of the target account, add Manage Users access.
    1. Grant the managing user Delegated External User Administrator permission. For more information on granting this permission, go to [Delegate Site Administration to an External User](https://help.salesforce.com/s/articleView?id=platform.networks_DPUA.htm&release=264.0.0&type=5 "Delegate the administration of your site to an external user to increase your site’s capacity for growth and reduce bottlenecks. External administrators can add, update, and disable members, and they can reset passwords and manage user permissions.").
    2. Under Authorized Access, add **Manage Users** to the Selected Access box.
    3. Save your changes.
4. Access the target account from a portal or site’s user profile menu. If you’re using the new customizable user profile menu, add the Account Switcher menu item. Otherwise, it appears by default.
    1. Go to Experience Builder, and click the user profile menu at the top of the screen.
    2. Click **Edit User Profile Menu**.
    3. Click **\+ Add Menu Item**.
    4. In the Type field, select **Event**.
    5. In the Event field, select **Account Switcher**.
    6. Click **Save Menu**.

- **[Create the Account Switcher User Permission Set](https://help.salesforce.com/s/articleView?id=platform.networks_account_switcher_permissions.htm&release=264.0.0&type=5)**  
    Create a permission set that allows an external user to switch to a different account from their account.