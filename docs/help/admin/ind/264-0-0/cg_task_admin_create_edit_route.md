---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d6355c42d9ed01894704cb634fed187b809c09ac92e26a8d9a663730873be31
title: Create a Route for Direct Store Delivery (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_edit_route.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_edit_route.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa377394ac13a696df32c24e5189e3923a8a2d949616ceade18d563e2ee13e3d
description: A route acts as a blueprint for creating tours. Use a route to define key characteristics, such as start warehouse, default user, and vehicles, for delivery, sales, or merchandising trips. A list of customer stops in a specific sequence, together with the visit type, is automatically assigned to a route. Routes are typically used in emerging or fragmented markets and are mapped to warehouses with drivers, products, and vehicles.
products:
  - Consumer Goods
release: "264"
---
# Create a Route for Direct Store Delivery (Enhanced Model)

A route acts as a blueprint for creating tours. Use a route to define key characteristics, such as start warehouse, default user, and vehicles, for delivery, sales, or merchandising trips. A list of customer stops in a specific sequence, together with the visit type, is automatically assigned to a route. Routes are typically used in emerging or fragmented markets and are mapped to warehouses with drivers, products, and vehicles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92504e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92504e64 ">To manage routes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92504e64 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Routes**.
2. Click **New**.
3. Enter the route name, description, and reference route template.
4. Fill these fields:
    
     
    | Field | Description |
    | --- | --- |
    | Valid From | Start date of the validity period of the route. |
    | Valid Thru | End date of the validity period of the route. |
    | Start Warehouse | Warehouse at the start of the tour. |
    | End Warehouse | Warehouse at the end of the tour. |
    | Default Start Time | Start time of the tour. |
    | Default User | Driver for the tour. |
    | Default Truck | Vehicle of the type Truck Fast or Truck Slow that the driver can use during the tour. Refers to a value from the Vehicle object. |
    | Trailer 1 | Vehicle of the type Trailer that the driver can use during the tour. Refers to a value from the Vehicle object. |
    | Trailer 2 | Second vehicle of the type Trailer that the driver can use during the tour. Refers to a value from the Vehicle object. |
5. Save your changes.

- **[Add Customers to Routes (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_customers_route.htm&release=264.0.0&type=5)**  
    After you create a route by using a route template, you can add one or more customers to the route. When you add customers, they’re added sequentially to the route. You can modify the customer sequence on the Edit Sequence page. You can create customers and a list of tasks for the customers on the route.
- **[Edit Customer Sequence in Routes (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_edit_customer_sequence.htm&release=264.0.0&type=5)**  
    Reorder the sequence of the customer in a route by providing the sequence number or use the drag-and-drop feature on the Edit Sequence page. Drivers execute the tasks and the visits for customers based on the customer sequence set in a route.