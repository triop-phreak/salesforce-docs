---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 495c05f25abaa332b83de74c4cac1b4f0e46ff7f33d27db2bb21f58a34f4533e
title: Order Fulfillment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_fulfillment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12170b8a2c22bd9f778e662ec8e52d05ec8f7164d91254a9cc85a8ee94eb0038
description: The order fulfillment process streamlines the allocation, assignment, picking, packing, and shipment of order items.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Fulfillment

The order fulfillment process streamlines the allocation, assignment, picking, packing, and shipment of order items.

- **[Fulfillment Processes and Flows](https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_processes_and_flows.htm&release=264.0.0&type=5)**  
    Order Management includes an unmanaged package containing sample flows and processes. The samples demonstrate how you can create a fulfillment process to allocate order items to a fulfillment location and generate a fulfillment order.
- **[Fulfillment Types](https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_types.htm&release=264.0.0&type=5)**  
    Order Management provides three fulfillment categories and six fulfillment types. Each category is associated with one or more types. You can’t change the categories, but you can customize the list of types as long as you associate each category with at least one type.
- **[Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.om_inventory.htm&release=264.0.0&type=5)**  
    Omnichannel Inventory delivers real-time inventory availability at the location level across all your fulfillment channels. If you’re using Omnichannel Inventory with Order Management, you can get inventory availability data from the Omnichannel Inventory service and use APIs to transfer, fulfill, and release reservations. You can also manage fulfillment locations and location groups using the Omnichannel Inventory app.
- **[Configure Fulfillment Locations](https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_locations.htm&release=264.0.0&type=5)**  
    Configure the location object to represent your locations and, optionally, location priorities. Then create a location record for each fulfillment location.
- **[View Fulfillment Locations](https://help.salesforce.com/s/articleView?id=commerce.om_view_fulfillment_locations.htm&release=264.0.0&type=5)**  
    Fulfillment locations identify the physical locations from which order product items are fulfilled, such as warehouses and retail stores.
- **[View Order Fulfillment Details](https://help.salesforce.com/s/articleView?id=commerce.om_view_order_fulfillment_details.htm&release=264.0.0&type=5)**  
    You can view fulfillment details and statuses on the Fulfillment Order page.
- **[Change the Status of a Fulfillment Order](https://help.salesforce.com/s/articleView?id=commerce.om_update_the_status_of_a_fulfillment_order.htm&release=264.0.0&type=5)**  
    Typically, the status of a fulfillment order updates automatically as the order moves through the fulfillment workflow. If needed, you can also update the status manually if the order hasn’t yet been fulfilled. However, you can’t go back to a status that’s already been passed in the workflow.
- **[Remove an Item from a Fulfillment Order](https://help.salesforce.com/s/articleView?id=commerce.om_remove_an_item_from_a_fulfillment_order.htm&release=264.0.0&type=5)**  
    Removing an item from a fulfillment order cancels the fulfillment process for the item. You can remove an order item only if it hasn’t been fulfilled. For example, you can reallocate an item to a new fulfillment order if the item is no longer available at the specified location.
- **[Change Shipping Details for a Fulfillment Order](https://help.salesforce.com/s/articleView?id=commerce.om_update_shipping_details_for_a_fulfillment_order.htm&release=264.0.0&type=5)**  
    You can change the shipping method and shipping address at any time before an order is fulfilled.