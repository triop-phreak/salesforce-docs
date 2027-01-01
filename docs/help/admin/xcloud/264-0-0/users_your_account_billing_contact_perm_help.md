---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 210337fa7936df65dd238fb86ac1daad5c7903d6679dc5ce39310501263959eb
title: Update Billing Contact Access to the Your Account App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/users_your_account_billing_contact_perm_help.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.users_your_account_billing_contact_perm_help.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0321b3a11fd35c4d96ae7d4a67803a9b3a56aae6ac3548da069359e3245248b7
description: Make sure that the billing contact on each Salesforce contract has access to the Your Account app by granting access from the Contract page or through Setup. When you give billing contacts access to Your Account, users get the permissions they must have to manage their billing and contracts.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Update Billing Contact Access to the Your Account App

Make sure that the billing contact on each Salesforce contract has access to the Your Account app by granting access from the Contract page or through Setup. When you give billing contacts access to Your Account, users get the permissions they must have to manage their billing and contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12224e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12224e73 ">To use the Your Account app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12224e73 ">Manage Billing or Manage Subscriptions in Your Account: Identity User
              permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12224e73 ">To give user access to the Your Account app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12224e73 ">Manage Users </td>

          </tr>
        </tbody>
      </table>

## Update Billing Contact Access from the Contract Page

To better control the management of billing activities, Salesforce admins can grant Your Account app access from the Contract page. Admins aren’t required to create or update users outside of Your Account, saving additional steps.

1. Launch the Your Account app, and then click **View Contracts**.
2. Select the contract for which you want to update the billing contact.
3. To change the billing contact and grant access to Your Account, click **Edit**.
    
    Doing so assigns the Your Account App Admin permission set, which includes the Manage Billing permission.

If the current billing contact doesn’t have access, you see the **Give Access** link. If the user doesn’t exist, a user is created using an identity license. The user gets the Your Account App Admin permission set, which includes the Manage Billing permission.

![Billing Contact info with highlights of Edit and Give Access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/242_ya_billing_contact_perm_help.png)

## Update Billing Contact Access from Setup

If you get an error updating a billing contact from the contracts page, you can grant access directly from Setup.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the user profile for the billing contact, and then navigate to the **Permission Set Assignments** section and click **Edit Assignments**.
3. Select the **Manage Subscriptions in Your Account: Identity User** permission set and move it to Enabled Permission Sets. Then save the change.
    
    ![Manage Subscriptions in Your Account: Identity User permission set enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/manage_subscriptions_identity_perm.png)