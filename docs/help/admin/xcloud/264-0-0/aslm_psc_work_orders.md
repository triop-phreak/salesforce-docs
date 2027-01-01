---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1543542e9b9b0606c2d1dcacd605836ee38ed0ea400da344b6b7b396fc7f0a53
title: Create Work Orders for Product Service Campaign Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_work_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_work_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e28de39a3b45711dad86ea1d8989e37576cdd7d16f61985027ea72012203e78
description: Service agents can manage and monitor the services and upgrades on assets and vehicles in a product service campaign by creating work orders. Work orders describe the work that service technicians and agents perform during service appointments, and outline asset service plans. Generate work orders for selected items or all items in a campaign with minimum effort.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Work Orders for Product Service Campaign Items

Service agents can manage and monitor the services and upgrades on assets and vehicles in a product service campaign by creating work orders. Work orders describe the work that service technicians and agents perform during service appointments, and outline asset service plans. Generate work orders for selected items or all items in a campaign with minimum effort.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33495e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33495e70 ">Create work order and work order line items for product service campaigns</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33495e70 ">
              <p>Read access on Product Service Campaign</p>
              <p>AND</p>
              <p>Read access on Product Service Campaign Item</p>
              <p>AND</p>
              <p>Create access on Work Order</p>
              <p>AND</p>
              <p>Create access on Work Order Line Item</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Product Service Campaigns user permission</p>
            </td>

          </tr>
        </tbody>
      </table>

The generated work orders are associated to the product service campaigns and the product service campaign items. The Generated Target Record Type of each product service campaign item is changed to Work Order. The Generation Source of each work order is changed to Product Service Campaign Item.

If a work type is associated with the product service campaign, the work type is also associated with the generated work orders. The required products associated to the work type are also inherited by the generated work orders. Work types represent the types of tasks that your service teams perform and help you standardize their work. Create Work Type records to list the types of work your teams perform and specify their estimated duration, operation hours, required products, and other critical details. You can create Product Required records to list products and parts that are required to complete tasks with a specific work type.

## Create Work Orders for All Product Service Campaign Items

Generate work orders for all items in a product service campaign that don't already have an associated work order.

1. Open a product service campaign.
2. In the quick actions menu, click **Create Work Orders for All Items**.
3. To confirm the creation of the work orders, click **Confirm**.
    
    You receive a notification after the work orders are generated for the product service campaign items. To go to the product service campaign, click the notification.

To view work orders generated for product service campaign items, on the Work Order object, create a list view that filters records with Generated Target Record Type as Work Order. To view items in a specific campaign for which work orders are generated, open the product service campaign. In the Product Service Campaign Item related list, filter for records with Generated Target Record Type as Work Order.

## Create Work Orders for Selected Product Service Campaign Items

Generate work orders for each selected item in a product service campaign that doesn’t already have an associated work order.

1. Open a product service campaign, and go to the Product Service Campaign Items related list.
2. If needed, click **View All** to view all the product service campaign items related to the product service campaign.
3. If needed, to find the required product service campaign items, add a filter to the related list.
    
    For example, to find product service campaign items for which work orders haven't been created, add a filter where Generated Target Record Type is None.
4. Select the product service campaign items for which you want to create a work order.
5. Click **Create Work Orders for Selected Items**.
6. To confirm the creation of the work orders, click **Confirm**.
    
    You receive a notification after the work orders are generated for the product service campaign items. To go to the product service campaign, click the notification.

To view work orders generated for product service campaign items, on the Work Order object, create a list view that filters records with Generated Target Record Type as Work Order. To view items in a specific campaign for which work orders are generated, open the product service campaign. In the Product Service Campaign Item related list, filter for records with Generated Target Record Type as Work Order.