---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 854e6ca0e22c81f3182c3c9369592274ab7aeab16a7c2716adba8cb3224c2a6a
title: Digital Wallet Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67ae3c26be29abaff4bf4114e9207deb0c556b0b09edd698630e0254a817b427
description: To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Digital Wallet Permissions

To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: Sandboxes</td></tr></tbody></table>

## Digital Wallet Access for Admins

If you're a Salesforce admin and your org uses Digital Wallet-enabled products, you can automatically access Digital Wallet from the Digital Wallet app or Your Account app. However, you likely require other permissions to access some of our key features. See the “Digital Wallet Permissions Reference” table for details.

## Digital Wallet Access for Non-Admin Users

To grant access to non-admin users, give them the “View Consumption” or “View License Utilization” permission in either a permission set or custom profile via the Setup menu. See [Manage Your Salesforce Account](https://help.salesforce.com/s/articleView?id=xcloud.users_checkout.htm&language=en_US) for information on how to access Digital Wallet for Your Account app users. Other Digital Wallet features require that you assign other licenses and permissions sets. See the “Digital Wallet Permissions Reference” table for details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note Users who are assigned to the Identity user license can access Digital Wallet only through [Your Account user permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5).

In this example, the View Consumption system permission is added to a custom permission set called “Digital Wallet.”

![Digital Wallet View Consumption system permission added to a custom permission set called Digital Wallet in Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-add-view-consumption-permission.png)

## Digital Wallet Permissions Reference

Here's an overview of permissions required to access Digital Wallet and its supported features. Contact your Salesforce admin if you require assistance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d7054e124">Permission, Permission Set, or License</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d7054e127">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">View License Utilization permission</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Provides access to the Digital Wallet app and License Utilization.</p>
              <p style="margin-bottom:0;">Assign to:
                all Digital Wallet users who require access to view seat-based products and
                licenses information.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">View Consumption permission</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Provides access to the Digital Wallet app, Digital Wallet home page, and
                Consumption Analytics.</p>
              <p style="margin-bottom:0;">Assign to: all Digital Wallet users who require access to
                view usage for consumption-based products.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">Manage Billing user permission or Your Account App admin user permission
              set</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Provides access to the Your Account app.</p>
              <p style="margin-bottom:0;">Assign to: all users of the Your
                Account app</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">Data Cloud Architect permission set</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Provides access to all functionality within Data 360.</p>
              <p style="margin-bottom:0;">Assign to: users who
                administer and manage Data 360.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">“Access to manage the template framework templates” permission</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Allows access to create, update, and manage app templates. </p>
              <p style="margin-bottom:0;">Assign to: users
                who install the Consumption Tagging app for the Consumption Analytics Tableau Next
                dashboard.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">Data Cloud User permission set</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Required to view the data in the Data 360 and the Tableau Next
                dashboards.</p>
              <p style="margin-bottom:0;">Assign to: non-admin users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">Tableau Next Limited Consumer permission set</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Provides standard users access to the Consumption Analytics dashboard. Also
                assign the Tableau Next Limited Consumer license.</p>
              <p>Digital Wallet includes 10
                Tableau Next Limited Consumer licenses for your users, at no additional cost. If
                you have questions about whether you have additional licenses from other products,
                or if you require more licenses, contact your Account Executive.</p>
              <p style="margin-bottom:0;">Assign to:
                non-admin users or users who aren’t assigned a higher Tableau Next
                license.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">Assign Consumption Tags</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Allows users to assign and unassign existing consumption tags to resources. To
                assign tags, users must have access to the associated resources through a profile or
                permission set.</p>
              <p style="margin-bottom:0;">Assign to: Users who have access to the resources but don’t
                require the ability to create custom tags.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">Manage Consumption Tags</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Gives users the ability to create, edit, delete, assign, and unassign
                consumption tags and tag groups.</p>
              <p style="margin-bottom:0;"><strong>Assign to:</strong> Admins or users responsible for
                defining your organization's tagging strategy</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission, Permission Set, or License" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e124 ">View Consumption Tags</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7054e127 ">
              <p>Grants users read-only access to view tags, tag groups, and the tag assignments
                for resources to which they have access.</p>
              <p style="margin-bottom:0;">Assign to: Users who want to understand
                how resources are categorized for reporting but don’t require the ability to
                manage consumption tags.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Tab Visibility for Digital Wallet Tabs

When Digital Wallet is installed, we enable visibility to view its associated features for standard profiles. Each Digital Wallet feature is associated with a tab. If your access was granted using a different method and you can't see a feature, see Salesforce Help: [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&language=en_US) to fix the issue, or contact your Salesforce admin for assistance. To be sure that Digital Wallet users have access to its features, set tab visibility to `Default On` for:

- Consumption Cards
- License Utilization
- Consumption Tags
- Consumption Analytics
- Product Limits

## Access for Your Account Identity Users to View Consumption Cards

You can provide access to the Identity User to view Digital Wallet consumption cards by assigning Your Account app user permissions. The Your Account app is where you can go to manage contracts and renewals, view and download invoices, and purchase more usage for Digital Wallet cards.

Admins and other Salesforce users with the Manage Billing permission have access to the Your Account app. For other users, you can assign them the Identity license to provide access to Digital Wallet consumption cards without providing full access to the Salesforce org. Assign the Identity User both the “Your Account App: Identity User” permission set license and the “Manage Subscription in Your Account: Identity Users” user permission. See Salesforce Help: [Give Your Billing Users Free Access to the Your Account App](https://help.salesforce.com/s/articleView?id=xcloud.users_your_account_perm_set.htm&language=en_US) for step-by-step instructions.

#### See Also

- [_Salesforce Help_: User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&language=en_US)
- [_Salesforce Help_: Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US)
- [_Salesforce Help_: Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US)
- [_Salesforce Help_: Manage Your Salesforce Account (Your Account app)](https://help.salesforce.com/s/articleView?id=xcloud.users_checkout.htm&language=en_US)