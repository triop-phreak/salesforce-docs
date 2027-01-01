---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4da1eac5eb845c25e25f27529ae7dc7b1aa8591b3bed7cf672b0c89cf047b920
title: Create and Submit an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_create_and_submit_standard_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_create_and_submit_standard_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8b51fa006a83bb72d92960d0395789b763a3a7bbf41698b838cdc104086a8ee
description: Sales reps submit simple or bundled product orders in Dynamic Revenue Orchestrator (DRO) for decomposition and to instantiate the orchestration plan.
products:
  - Revenue Cloud
release: "264"
---
# Create and Submit an Order

Sales reps submit simple or bundled product orders in Dynamic Revenue Orchestrator (DRO) for decomposition and to instantiate the orchestration plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d253047e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d253047e71 ">To create and submit a Standard Order:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d253047e71 ">
              <p>Fulfillment Designer </p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Before creating order for fulfillment:

- [Design Your Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_design_time_orchestration.htm&release=264.0.0&type=5 "Build strategic, efficient, and adaptable order orchestration in Dynamic Revenue Orchestrator (DRO). Create order fulfillment steps, fulfillment step groups, dependencies, and rules for how DRO fulfills orders. Fulfillment steps can be automated, manual, or dependent on other steps.") solution.
- [Automate Order Submission to Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_order_submission_to_dro.htm&release=264.0.0&type=5 "Create a record-triggered flow that automatically submits Revenue Cloud orders to Dynamic Revenue Orchestrator when the orders are activated.").

To create an order and submit it to DRO:

1. From the App Launcher, find and select **Dynamic Revenue Orchestrator**.
2. From the app navigation menu, select **Orders**.
3. Click **New Order**.
4. Select an account name for the new order.
5. Enter an Order Start Date.
6. Save your work.
7. On the Order page, click **Add Products**.
8. From the Choose Price Book page, select **Standard Price Book** and save.
9. From the Add Products page, search for and select the products that you want to add to the order and click **Next**.
10. Enter the product quantity and save your changes.
11. Update the Order status to Activated and submit the order.
    
    To make the Submit Sales Transaction invocable action button available on the Order page, you must create a flow for submitting an order and then add that flow to the Order page. For more information, see [Automate Order Submission to Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_order_submission_to_dro.htm&release=264.0.0&type=5 "Create a record-triggered flow that automatically submits Revenue Cloud orders to Dynamic Revenue Orchestrator when the orders are activated.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Some companies use additional Revenue Cloud features such as Product Catalog Management, Pricing, and Transaction Management. If this is the case, refer to [Manage Quote and Order Lifecycle Actions](https://help.salesforce.com/s/articleView?id=ind.qocal_sales_transactions_rev_cloud.htm&release=264.0.0&type=5 "Sales representatives use specialized actions to duplicate records, adjust pricing, and apply negotiated terms to streamline the transaction lifecycle. These tools ensure consistency across proposals and help sales reps manage complex customer requirements efficiently while reducing manual entry errors.").

#### See Also

- [Developer Documentation: Submit Sales Transactions (API)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_submit_sales_transaction.htm)