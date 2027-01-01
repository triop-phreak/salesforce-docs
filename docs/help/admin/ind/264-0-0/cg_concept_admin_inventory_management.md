---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b44f9e48519678c0078900a099d4f52b4bcaaaae25996544f812625018e90ddf
title: Set Up Inventory Management for Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_inventory_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_inventory_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7e3d586a068adc4109558cf329bcd7756e917abfdeafb76610028bc3b8c8e93
description: Inventory management involves tracking the existing inventory or stock of products and managing the demands or orders on the stock efficiently. In the retail industry, requests or orders for stock are placed from stores to the manufacturer’s head office. The head office issues purchase orders to the vendors who ship the products to warehouses. The warehouses store and distribute the products to retail stores and wholesalers. The retail and wholesale stores sell the products directly to customers.
products:
  - Consumer Goods
release: "264"
---
# Set Up Inventory Management for Retail Execution (Enhanced Model)

Inventory management involves tracking the existing inventory or stock of products and managing the demands or orders on the stock efficiently. In the retail industry, requests or orders for stock are placed from stores to the manufacturer’s head office. The head office issues purchase orders to the vendors who ship the products to warehouses. The warehouses store and distribute the products to retail stores and wholesalers. The retail and wholesale stores sell the products directly to customers.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

Inventory management is part of the Consumer Goods Cloud Enhanced Model, which is delivered as a managed package.

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Check out this feature in Salesforce Go! Explore more content and discover related features. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

Sales managers can use inventory management in Consumer Goods Cloud to easily manage the moving inventory or stock of products. These are the types of inventories in Consumer Goods Cloud:

- **Inventories**: Use inventories to track products that sales reps deal with. A manufacturer owns the products in the inventory and keeps the products in the personal storage space.
- **Quotas**: Use quotas to manage any limits on the number of products that a manufacturer can provide to a customer, such as advertising material and product samples.
- **Cash floats**: Use cash floats to track cash transactions or payment collections for an order. Payment processes use inventory to assign the collected cash to a manufacturer.

When a sales rep places an order on behalf of a customer, the system validates the ordered quantity against the available stock or the quota allocated for the customer or the rep. With this information available, reps can better manage an order.

Create inventory transaction templates to define the rules that govern inventories and quotas. For example, 100 units of a product are assigned to a rep. If the rep delivers 20 units, the remaining 80 units can be shown as available units.

To manage inventories for an order, set up Inventory Control in your order item template.

Inventory management also facilitates validations, which stop the sales rep from releasing an order when the allocated inventory or quota is exceeded. This configuration is maintained in the order item template, under Inventory Control.

Admins can use the order item template to set up and maintain Order Item Inventory Transactions, which is the junction object that contains the Inventory Control Template and the Inventory Transaction Template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note The Consumer Goods Cloud Desktop app doesn’t support inventory tracking as part of the order.

Here are the roles and responsibilities of users who deal with inventory management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91151e124">User Persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91151e127">Role</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d91151e124 ">HQ Sales Manager</td>

          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d91151e127 ">Defines regions or customer types for products.</td>

        </tr>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d91151e124 ">Inventory Manager or Supervisor</td>

          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d91151e127 ">
            <ul>
              <li>Assigns quotas to sales reps and customers.</li>

              <li>Creates inventory transactions.</li>

              <li>Adds transactions from the inventory.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d91151e124 ">Sales Rep or Tour Driver</td>

          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d91151e127 ">
            <ul>
              <li>Creates inventory.</li>

              <li>Edits an existing inventory.</li>

              <li>Reviews the list of existing inventories and quotas.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d91151e124 ">Business Admin</td>

          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d91151e127 ">Reviews existing list of inventory templates and inventory transaction
            templates.</td>

        </tr>
      </tbody>
    </table>

Here are the steps to set up inventory management.![Diagram showing a workflow of tasks performed to set up inventory management by different personas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_inventory_management.jpg)

1. **[Create an Inventory Control Template](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_inventory_control_template.htm&release=264.0.0&type=5)**  
    To define the properties of an inventory including its unit of measure, and whether the inventory is relevant to manufacturers or customers, create inventory control template records. To create an inventory or a quota for a product by using a specific inventory control template, assign the product to the template. The assignment is valid for a specific period. Cash floats aren’t assigned to any product.
2. **[Create an Inventory Transaction Template](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_inventory_transaction_template.htm&release=264.0.0&type=5)**  
    To define the movement behavior of an inventory, create an inventory transaction template. For example, when a standard order is released, the number of units of an item that's delivered as a part of the order gets deducted from the available inventory. To ensure inventory control for an order item, set up Inventory Control of the order item template.
3. **[Create an Inventory Record for Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_inventory_record_inventory_type.htm&release=264.0.0&type=5)**  
    To track the products that reps deal with, create inventory records. Define quotas for reps and customers for controlled distribution of specific products based on legal requirements or company rules. You can create three types of inventory records: Inventory, Quota, or Cash Float. The properties of an inventory record depend on the inventory control template that you use to create the inventory. You can also add other attributes to the inventory, such as the initial quantity of the inventory. You can define the inventory or the quota for a sales rep or a customer on multiple levels based on the organization unit and the customer hierarchy.
4. **[Create an Inventory Transaction](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_inventory_transaction.htm&release=264.0.0&type=5)**  
    Inventory transactions for a sales rep are always part of a process. For example, you can reduce the inventory by creating an order or increase the inventory by creating a return order. You can also add products or quantities after a delivery from a replenishment order. All inventory movements are recorded as inventory transactions. An inventory transaction is created automatically after an order is released. You can also create inventory transactions manually to record the initial product quantity values of a user inventory. An inventory record can include multiple inventory transactions.