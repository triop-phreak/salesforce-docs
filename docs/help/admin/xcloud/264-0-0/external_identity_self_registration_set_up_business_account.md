---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 538f1f66e2fcdfa8c315c0d0122e500419b7b340e1d242fd0cb28863d3ff62d0
title: Create a Business Account for Self-Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_self_registration_set_up_business_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_self_registration_set_up_business_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fa4f53a9d33e049eed42560c90bd1458321ce00b1cc43f45a00305d19803719
description: If you want to save your new users as part of an organization, create a business account. When users self-register, they're added as contacts to the business account associated with their company.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Business Account for Self-Registration

If you want to save your new users as part of an organization, create a business account. When users self-register, they're added as contacts to the business account associated with their company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89823e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89823e49 ">To access Experience Workspaces:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89823e49 ">
              <ul>
                <li>Access Site Management OR Manage Sites OR Create and Set Up Sites</li>
                <li>AND is a member of the site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89823e49 ">To create and edit Visualforce pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89823e49 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89823e49 ">To edit Apex classes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89823e49 ">
              <ul>
                <li>Author Apex</li>
                <li> AND Customize Application</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, enter Accounts, then select **Accounts**.
2. Click **New**.
3. Add a name for the account.
4. Fill out the remaining fields as needed. For guidance on filling out business account fields, visit [Account Fields](https://help.salesforce.com/s/articleView?id=sales.account_fields.htm&type=5&language=en_US) in _Salesforce Help_.

To learn more about managing and creating accounts, visit these resources.

- _Salesforce Help_: [Manage Accounts and Contacts](https://help.salesforce.com/s/articleView?id=sales.sales_core_manage_accounts_contacts.htm&type=5&language=en_US)
- _Trailhead_: [Accounts & Contacts for Lightning Experience](https://trailhead.salesforce.com/en/content/learn/modules/accounts_contacts_lightning_experience)