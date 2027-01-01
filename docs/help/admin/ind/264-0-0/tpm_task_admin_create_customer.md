---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bbcac97e0d8e2da14aed95897e5378688c05350f89fd51a95c72fa79f02a34f
title: Create a Customer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_create_customer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_customer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aa47e976bee8e2482a7324d6c6e8cca8e91ca959cc2f14df518a942772a4175
description: When you create a customer by using a customer template, they inherit the metadata of the sales organization associated that’s with the template.
products:
  - Consumer Goods
release: "264"
---
# Create a Customer

When you create a customer by using a customer template, they inherit the metadata of the sales organization associated that’s with the template.

### Required Editions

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75776e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75776e67 ">To create a customer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75776e67 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Enter a name and customer number for the customer.
4. Select a customer template.
5. To make this customer a part of a hierarchy, select a parent customer.
6. Select the operating hours for the customer.
7. Enter the shipping and communication addresses.
8. Save your changes.
9. Allow a user to plan promotions for the customer.
    1. In the Customer Manager related list, click **New**.
    2. Select a user.
    3. Select the management type.
    4. Select the dates that define the validity period of the association.
    5. Select **Active**.
    6. To make the user the main manager of the customer, select **Main**.
    7. Save your changes.
10. Define the relationship of the customer with another customer. For example, if the other customer is the wholesaler for this customer, define the relationship in this step.
    1. In the Customer Relationship related list, click **New**.
    2. Select a related customer.
    3. Select the relationship type.
    4. To make this relation the primary relationship, select **Primary Relationship**.
        
        Within a specific period, only one relationship can be marked as the primary relationship.
    5. Select the dates that define the validity period of the relationship.
    6. Save your changes.
11. Define the relationship of another customer with this customer. For example, if this customer is the wholesaler for another customer, define the relationship in this step.
    1. In the Related Customer’s Relationship related list, click **New**.
    2. Select a customer.
    3. Select the relationship type.
    4. To make this relation the primary relationship, select **Primary Relationship**.
        
        Within a specific period, only one relationship can be marked as the primary relationship.
    5. Select the dates that define the validity period of the relationship.
    6. Save your changes.
12. Define the roles for the customer.
    1. In the Customer Extensions related list, click **New**.
    2. Select a state of the extension.
    3. Select the priority level of the customer.
    4. Select the company type and the trade type.
    5. Select the customer level that determines its placement in the hierarchy.
    6. Select a pricing type.
    7. Enter the start and end dates for the roles that you want to assign to the customer.
    8. Select a weekday share profile.
    9. In the Budget Management Details section, enter the overdraw allowance percentage for fixed and rate-based funds.
    10. Save your changes.