---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14a6df55a6db8ef55975b5dbe3a388e3dd12aecf23d04c09009504887a64bb20
title: Create Orders to Calculate Sales Agreement Actuals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_directorders_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_directorders_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cd2484c249ae8f57035651254ea39aa3f6bcfa3c0e800a22c3d2b5eb12fc734
description: If the actual quantities are automatically calculated from direct orders, create orders from the related list of a sales agreement record. A daily run automated process derives the product quantity fulfilled in each activated order, and then updates that quantity in the sales agreement.
products:
  - Manufacturing
release: "264"
---
# Create Orders to Calculate Sales Agreement Actuals

If the actual quantities are automatically calculated from direct orders, create orders from the related list of a sales agreement record. A daily run automated process derives the product quantity fulfilled in each activated order, and then updates that quantity in the sales agreement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107133e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e72 ">To create orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e72 ">Activate Orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e72 ">To create orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e72 ">Read and Edit access on Orders</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_tip.png)

Tip For a category-based sales agreement, if you want the orders for a product in a category to be considered for actuals calculation, you must select that category as the primary category for the product.

For an order to be considered in the actuals for a sales agreement, in that order record, select that sales agreement’s record and select the same account and price book as selected in the sales agreement record.

1. Create an order associated with a sales agreement.
    1. Open an activated sales agreement’s record.
    2. On the Related tab, in the Orders related list, click **New**.
    3. Search for and select the account associated with the sales agreement.
    4. Enter an order start date that’s on or after the start date of the sales agreement and before the end date of the sales agreement.
    5. In Status, select **Draft**.
    6. Enter the other details, and save your changes.
2. Add order products to the order.
    1. On the Related tab of the order, in the Order Products related list, click **Add Products**.
    2. Select the products to be added to the order, and click **Next**.
        
        You can add products only when the status of an order is Draft. We recommend that you add only those products that are also part of the associated sales agreement. There may be inconsistencies in the actuals calculations if you add products that aren’t part of the sales agreement. When an order is complete and is ready to be shipped or provisioned, activate the order.
    3. Specify the quantities and unit prices of the products.
        
        You can specify positive or negative values for quantities and unit prices for order products. Negative quantities for order products represent order recalls or returns. To create order products with negative quantities, ensure that your admin enabled negative quantities in Setup. See [Enable Negative Quantities for Order Products](https://help.salesforce.com/s/articleView?id=sales.customize_order_enable_neg_quantity.htm&type=5&language=en_US) .
    4. Save your changes.
3. Change the status of the order to Activated.
    
    You can edit product quantities after the order is activated.

The daily run automated process selects all activated orders a day after their start date. For a product or category present in both the activated order and the activated sales agreement, the order quantity is added to the actual quantity in the sales agreement. If there’s any active reduction order, the order quantity is deducted from the actual quantity in the sales agreement.

#### See Also

- [Recalculate Actuals for Sales Agreement Terms](https://help.salesforce.com/s/articleView?id=ind.sa_user_manualrecalculate_task.htm&release=264.0.0&type=5 "Recalculate actuals on the Agreement Terms tab of an active sales agreement with a single click. The recalculation process derives product quantities from all associated orders that are fulfilled from the last recalculation date, and updates the sales agreement.")
- [How Are Sales Agreement Actuals Calculated?](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_reference.htm&release=264.0.0&type=5 "A daily automated process derives and calculates sales agreement actuals from orders, from orders associated with contracts, or from quantities imported from external systems. Users can also manually recalculate the actuals of an activated sales agreement.")
- [Choose How Sales Agreement Actuals Are Calculated By Default](https://help.salesforce.com/s/articleView?id=ind.sa_admin_actualscalc_task.htm&release=264.0.0&type=5 "Define how actuals are calculated and updated by default in all sales agreements in your Salesforce org. Sales agreements actuals can be derived from orders, from orders associated with contracts, or from data imported from external systems. You can also give users the permission to change how the actuals of specific sales agreements are calculated. Users can also manually update the actual quantities of products for every schedule when a sales agreement is active.")