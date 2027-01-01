---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14bab2d16507747a8413d37b9deb1d465e7061794e75776bff74c7db510adda4
title: Create User Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_create_user_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_user_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a870cdea05fa118894fb2ae1308d04ec417b0cefd0127e3f786c1bd7d410d14
description: Create a user setting to control which customers and product categories an individual user can view or edit, and at what access level.
products:
  - Consumer Goods
release: "264"
---
# Create User Settings

Create a user setting to control which customers and product categories an individual user can view or edit, and at what access level.

### Required Editions

You can configure a user setting only if you create at least one KPI subset.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56602e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56602e69 ">To create a user setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56602e69 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Manage the edit and access rights for individual users based on the accounts and products that they’re responsible for. One user can manage one or multiple accounts and one or multiple products.

For example, User A manages Account 1 and the product category, Snacks. User B manages Account 1 and the product category, Beverages. At the same time, User A can manage Account 2 and product category Beverages, and User B can manage Account 2 and product category Snacks.

To control this level of access, create a user setting and define the customer and category combination for every user.

1. From the App Launcher, find and select **User Settings**.
2. Click **New**.
3. Select a user.
4. Select the management type of the user.
5. Select the weekdays that the user works on.
6. Select the KPI subsets that the user has access to.
7. Indicate whether the Considered Promotions Filter option is shown in the Define Your View section of the Account Plan Filters for the user.
8. Save your changes.
9. Give the user access to the products and the customers that the user is responsible for.
    1. In the Managed Products related list, click **New**.
    2. Select the product category that you want to give the user access to.
    3. Select the customer that you want to give the user access to.
        
        If you leave the Customer field blank, the user is the product manager of the product category for all customers in the sales organization.
    4. Select the access level for the product-customer combination.
    5. Save your changes.
    6. Click **Activate**.