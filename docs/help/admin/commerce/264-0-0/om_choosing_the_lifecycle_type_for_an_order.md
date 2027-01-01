---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd6701cf8b2b32f46c8526879857c3b6ca04b5a8340bb2eff2eab79f1d772ae9
title: Choose the Lifecycle Type for an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_choosing_the_lifecycle_type_for_an_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_choosing_the_lifecycle_type_for_an_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 125385a0bdf726c0c27a9440ffc5ec7779cd6df97c75033f7be3c1b553d7613b
description: You set the lifecycle type for an order when you create an order summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Choose the Lifecycle Type for an Order

You set the lifecycle type for an order when you create an order summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note You set the lifecycle type on the order summary—not the order—because other Salesforce apps use order records but don’t consider the lifecycle.

For most orders in B2C and B2B implementations, use the managed lifecycle. Some use cases for the unmanaged lifecycle include:

- Storing data in Salesforce for B2B orders that you manage in an external system, such as an ERP
- Importing inactive order data so that you can maintain a single system of record for both historical and new orders
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_warning.png)
    
    Warning Importing large numbers of orders can exceed an org’s daily API call limits. You can request a temporary increase for importing orders by opening a case with Salesforce Customer Support. Allow at least 2 weeks for Support to arrange the increase.

If you use both lifecycle types, implement logic to assign a type when creating an order summary. For example, customize your Create Order Summary flow to set the order lifecycle type based on a custom Order field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_important.png)

Important You can’t change an order summary’s lifecycle type.

## Using Managed Orders

Managed orders are processed in Order Management using automated workflows. To get you started, Order Management provides sample flows and processes that demonstrate a basic order workflow from start to finish. Your Salesforce admin can modify and extend the sample flows and processes to meet your company’s requirements. Your admin can also use Salesforce APIs and Apex custom code to configure your fulfillment workflows.

- For Salesforce B2C Commerce storefronts, Order Management includes a native integration.
- Salesforce B2B Commerce creates unmanaged orders by default. To use Order Management with B2B Commerce, or for other orders that originate in Salesforce, update your checkout process to create managed order summaries.
- For orders captured via other channels, build custom integrations with Order Management.

## Using Unmanaged Orders

To import unmanaged orders, format the data as it would be received from your storefront and load it using Salesforce Bulk API 2.0 or composite API. Assign each order an Activated status so that the Create Order Summary flow processes it. Doing so ensures proper creation of each order summary and its related records. Creating the order summary and its required associated records in any other way adds unnecessary risk.

For information on importing orders, see Importing Order Data in the Salesforce Order Management Developer Guide.

Be sure to customize the Create Order Summary flow to set the Order Lifecycle Type to Unmanaged. After an order summary is created, you can’t change it from unmanaged to managed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note When loading order data, remember that an order summary requires the source order to include at least one order delivery group. Before the Create Order Summary flow can run on an order, at least one associated order delivery group record must exist in Salesforce.

You can’t use most Order Management features with unmanaged orders. To work with them, implement custom functionality.

If these objects are associated with an unmanaged order summary, you can’t use Order Management API calls or actions with them. Create and manage the records directly.

- Fulfillment Order
- Fulfillment Order Product
- Fulfillment Order Product Adjustment
- Fulfillment Order Product Tax
- Invoice Line
- Payment
- Payment Line Invoice
- Return
- Shipment

#### See Also

- [Order Management Lifecycle Types](https://help.salesforce.com/s/articleView?id=commerce.om_order_lifecycle_types.htm&release=264.0.0&type=5 "An order summary’s lifecycle type specifies whether you manage it with Order Management features.")
- [Order Management Lifecycle Stages](https://help.salesforce.com/s/articleView?id=commerce.om_order_lifecycle_stages.htm&release=264.0.0&type=5 "Each order in Order Management moves through a series of stages that collectively make up the order lifecycle.")
- [Order Management Lifecycle Statuses](https://help.salesforce.com/s/articleView?id=commerce.om_lifecycle_object_status.htm&release=264.0.0&type=5 "Each object type has status categories with default statuses that reflect the order lifecycle. Find these statuses in Object Manger, in the Statuses section of an object type. You can’t change the status categories, but you can customize and add statuses as long as you associate each status with a status category. Having status categories that never change is helpful if you have custom processes that depend on a record’s status category.")