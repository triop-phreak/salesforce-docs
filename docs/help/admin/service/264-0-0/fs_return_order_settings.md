---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3308aaa6736322a4a9c764aa75988d4a61b9cdeb7953e6a65d68050ab1ff178
title: Guidelines for Tracking Customer Returns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_return_order_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_return_order_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 484173868268b0be49176d3dfe6ecd0a04685c23daa2d5d59f9a6d65ee3b3edf
description: Learn about common return scenarios and how to log them in Field Service. Use return orders to track customer returns, customer repairs, or inventory returning from a mobile worker’s van stock to a warehouse or supplier.
products:
  - Field Service
release: "264"
---
# Guidelines for Tracking Customer Returns

Learn about common return scenarios and how to log them in Field Service. Use return orders to track customer returns, customer repairs, or inventory returning from a mobile worker’s van stock to a warehouse or supplier.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Return orders are available in Lightning Experience, Salesforce Classic, the Salesforce mobile app, the Field Service mobile app for Android and iOS, and Experience Cloud sites built using Salesforce Tabs + Visualforce. Customers can initiate a return from a site, or call center reps can create return orders in response to a customer call or mobile worker request.

## Create Return Orders

Create return orders from the Return Orders tab or the Return Orders related list on accounts, contacts, product requests, cases, orders, or locations.

You can associate return orders with product requests, cases, accounts, contacts, orders, work orders, and more. This versatility lets you use return orders to track a wide range of return scenarios. It’s up to you to decide how return orders fit into your field service processes. For example, to minimize processing time, don’t associate return orders with product transfers.

When you create a return order, add return order line items to track the specific items being returned or repaired. Each line item must list one or more of the following: product, product item, asset, product request line item, and order product. If you select more than one of these fields on a return order line item, make sure they all link to the same product.

## Common Return Order Scenarios

Customer Returns

When a customer wants to return a product, create a return order. Follow these guidelines.

- On the return order:
    - If a customer case was created to address the return, select it in the Case field.
    - In the Source Location field, select the customer’s site where the product is located at the start of the return. You may need to leave this field blank if the customer’s site isn’t tracked as a location in Salesforce.
    - In the Destination Location field, select the inventory location where the item is returned for restocking, or the workshop where the item is salvaged or discarded.
    - In the Ship From address, enter the customer’s address where the product is at the start of the return.
- On the return order line item:
    - To represent the items being returned, fill out one or more of the following fields: product, product item, product request line item, and order product. For customer returns, you’ll likely use the Asset or Order Product fields.

For example, a customer of a hypothetical robotic arms company, Rockin’ Robotics, purchased a small hydraulic arm by mistake. To return it, they create a case from the customer site. The assigned call center rep creates a return order for the customer which lists the related order and order product. The call center rep then creates a product transfer to track the return of the arm to the warehouse. Upon its arrival, the on-site worker updates the quantity on the appropriate product item to indicate that the warehouse has gained a small hydraulic arm.

Customer Repairs

When a customer wants their product repaired or retrofitted, use a return order to track the repair and return of the product. Follow these guidelines.

- On the return order:
    - Link the return order to related work orders in the Work Orders or Work Order Line Items related lists. Most repairs involve a work order that was created for the customer.
    - If a customer case was created to address the repair, select it in the Case field
    - In the Source Location field, select the customer’s site where the product is at the start of the return. You may leave this field blank if the customer’s site isn’t tracked as a location in Salesforce.
    - In the Ship From address, enter the customer’s address where the product is at the start of the return.
    - In the Destination Location field, select the workshop where the product is repaired. You can use product transfers to track the movement of the product to and from the workshop.
- On the return order line items:
    - In the Repayment Method field, if the item will be returned to the customer after repair, select Return.
    - To represent the items being repaired, fill out one or more of the following fields: product, product item, product request line item, and order product. For customer repairs, you’ll likely use the Asset or Order Product fields.

For example, a Rockin’ Robotics customer wants their eight-year-old hydraulic arm retrofitted to use the most current technology. They call Rockin’ Robotics and the support call center rep creates a work order to have the arm retrofitted. The call center rep then associates the work order with a return order that tracks the return of the arm to the Rockin’ Robotics Workshop. After the arm is retrofitted, the work order is marked complete and a product transfer is created to track the return of the arm from the workshop to the satisfied customer.

Mobile Worker Returns

When a product is requested for a field service job but ends up going unused for any reason, use a return order to track the return of the product to the supplier or an inventory location. Follow these guidelines:

- On the return order
    - In the Product Request field, select the product request that the product was intended to fulfill. You can also associate the return order line items with the product request’s line items.
    - In the Account field, select the account that the product was intended for.
    - In the Source Location field, select the product’s location at the time of the creation of the return order. For example, a mobile worker’s service vehicle.
    - In the Destination Location field, select the product’s intended destination. For example, an inventory location such as a warehouse, or a supplier’s site.
    - In the Ship From address, enter the starting address of the return.
- On the return order line items
    - If the return order lists a product request, select the relevant product request line item in the Product Request Line Item field.
    - If the return doesn’t involve reimbursement (which is likely), set the Repayment Method to None.
    - In the Processing Plan field, select Restock if the item is returning to your inventory.
    - To represent the items being returned, fill out one or more of the following fields: product, product item, product request line item, and order product. For mobile worker returns, you’ll likely use the Product Request Line Item, Product, or Product Item fields. If you select a product item, choose the product item that is associated with the product’s source location.
- If needed, create an associated product transfer to track the transfer of the product from its current location back to your inventory.

For example, to prepare for an on-site installation appointment, a Rockin’ Robotics mobile worker creates a product request for three large hydraulic arms. Upon arriving at the site, the worker learns that only two arms are needed. To return the unwanted arm to the main warehouse, the worker creates a return order with one line item that lists the arm in the Product field. After the arm is returned to the warehouse, the warehouse product item can be updated to reflect the change in inventory numbers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note While you can track the return of products to your inventory using only a product transfer, return orders let you add information about why the product is being returned.

#### See Also

- [Return Order Fields](https://help.salesforce.com/s/articleView?id=service.fs_return_order_fields.htm&release=264.0.0&type=5 "Return orders and return order line items have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")
- [Create Report Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_reports.htm&release=264.0.0&type=5 "Create report types to track field service activity in your org. To take your reporting a step further, use the Field Service Analytics App.")