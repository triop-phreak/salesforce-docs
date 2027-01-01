---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 792634a9319bbb5f4b6063fff86a6ec7f26421fce866497db737000186e542a3
title: Create Orders Associated with Contracts to Calculate Sales Agreement Actuals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_contractorders_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_contractorders_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aa250e339368f066ccbb72c03fb4fcaaecea08bae8987289c5a4fa94be2f988
description: To derive sales agreement actual values from orders associated with contracts, create a sales agreement with the actuals calculation mode as Automatically from orders through contracts. Create orders and contracts that are related to the sales agreement. A daily automated process derives the product quantity fulfilled in each active order, and updates the actual quantity in the sales agreement.
products:
  - Manufacturing
release: "264"
---
# Create Orders Associated with Contracts to Calculate Sales Agreement Actuals

To derive sales agreement actual values from orders associated with contracts, create a sales agreement with the actuals calculation mode as Automatically from orders through contracts. Create orders and contracts that are related to the sales agreement. A daily automated process derives the product quantity fulfilled in each active order, and updates the actual quantity in the sales agreement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83575e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e72 ">To create orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e72 ">
              <p>Create permission on Orders </p>
              <p style="margin-bottom:0;">AND Activate Orders user permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e72 ">To create contracts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83575e72 ">
              <p>Create permission on Contracts</p>
              <p style="margin-bottom:0;">AND Activate Contracts user permission</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_tip.png)

Tip For a category-based sales agreement, if you want orders for a product in a category to be considered for actuals calculation, you must select that category as the primary category for the product.

1. Create a contract associated with a sales agreement.
    1. Open a sales agreement’s record.
    2. On the Related tab, in the Contracts related list, click **New**.
    3. Search for and select the account associated with the sales agreement.
    4. Enter a contract start date that’s on or after the start date of the associated sales agreement, and before the end date of the sales agreement.
    5. Enter the contract term.
        
        Ensure that the contract end date is on or before the end date of the associated sales agreement.
    6. In Status, select **Draft**.
    7. Enter the other details, and save your changes.
2. Create an order associated with the sales agreement and the contract.
    1. Open an activated sales agreement’s record.
    2. On the Related tab, in the Orders related list, click **New**.
    3. Search for and select the account associated with the sales agreement.
    4. In Contract Number, search for and select the contact to be associated with the orders.
    5. Enter an order start date that’s on or after the start date of the sales agreement and before the end date of the sales agreement.
        
        The start date of the order must be after the contract’s start date. The start date of the order serves as the primary condition based on which actual quantities are picked up for calculation. All actuals are computed based on the start date.
    6. In Status, select **Draft**.
    7. Enter the other details, and save your changes.
3. Add order products to the order.
    1. On the Related tab of the order, in the Order Products related list, click **Add Products**.
    2. Select the products to be added to the order, and click **Next**.
        
        You can add products only when the status of an order is Draft. We recommend that you add only those products that are also part of the associated sales agreement. There may be inconsistencies in the actuals calculations if you add products that aren’t part of the sales agreement. When an order is complete and is ready to be shipped or provisioned, activate the order.
    3. Specify the quantities and unit prices of the products.
        
        You can specify positive or negative values for quantities and unit prices for order products. Negative quantities for order products represent order recalls or returns. To create order products with negative quantities, ensure that your admin enabled negative quantities in Setup. See [Enable Negative Quantities for Order Products](https://help.salesforce.com/s/articleView?id=sales.customize_order_enable_neg_quantity.htm&type=5&language=en_US) .
    4. Save your changes.
4. Change the status of the order to Activated.
    
    You can edit product quantities after the order is activated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note You can associate sales agreements with contracts irrespective of the way the actuals of the sales agreements are updated. In other words, you can also associate contracts with sales agreements with actuals calculations mode as Automatically from direct orders and Manually using API upload. If you associate contracts with sales agreements with these actuals calculations modes, the daily automated process doesn’t derive the actuals from the orders and contracts. You must build custom data and transfer methods to update the actuals.

#### See Also

- [Recalculate Actuals for Sales Agreement Terms](https://help.salesforce.com/s/articleView?id=ind.sa_user_manualrecalculate_task.htm&release=264.0.0&type=5 "Recalculate actuals on the Agreement Terms tab of an active sales agreement with a single click. The recalculation process derives product quantities from all associated orders that are fulfilled from the last recalculation date, and updates the sales agreement.")
- [How Are Sales Agreement Actuals Calculated?](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_reference.htm&release=264.0.0&type=5 "A daily automated process derives and calculates sales agreement actuals from orders, from orders associated with contracts, or from quantities imported from external systems. Users can also manually recalculate the actuals of an activated sales agreement.")
- [Choose How Sales Agreement Actuals Are Calculated By Default](https://help.salesforce.com/s/articleView?id=ind.sa_admin_actualscalc_task.htm&release=264.0.0&type=5 "Define how actuals are calculated and updated by default in all sales agreements in your Salesforce org. Sales agreements actuals can be derived from orders, from orders associated with contracts, or from data imported from external systems. You can also give users the permission to change how the actuals of specific sales agreements are calculated. Users can also manually update the actual quantities of products for every schedule when a sales agreement is active.")