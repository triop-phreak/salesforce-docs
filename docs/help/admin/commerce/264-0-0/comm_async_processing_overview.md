---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d279ac1124c760a3bce97b02f92500715bd7ab0a44dc56930cfc13a07d605bd5
title: Resolving Asynchronous Order Failures in B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_async_processing_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_async_processing_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae64db960553f6d6063c191d2339af0851e2894b7e031ea575b78d45a4a24da4
description: B2B stores created with the LWR template in Spring ’23 or later process orders asynchronously. Asynchronous order processing improves store performance and responsiveness. However, when an order is processed asynchronously, the store can sometimes generate failed orders (PlaceOrderFailed exceptions). To handle these exceptions, you give the Commerce admin access to the Process Exception object and activate the Retrigger Place Order flow.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Resolving Asynchronous Order Failures in B2B Stores

B2B stores created with the LWR template in Spring ’23 or later process orders asynchronously. Asynchronous order processing improves store performance and responsiveness. However, when an order is processed asynchronously, the store can sometimes generate failed orders (PlaceOrderFailed exceptions). To handle these exceptions, you give the Commerce admin access to the Process Exception object and activate the Retrigger Place Order flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Salesforce recommends that you use [Streamlined Place Order](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-streamlined-place-order.html), or remove the custom flow used to create Order Summary if you want to use older Place Order APIs. If you're not using Streamlined Place Order, a successful order can be created using a custom flow, while the cart is stuck in Pending state. In this case, the Order Summary page could show multiple entries for the same order.

If you enable the setting to Release reserved resources on failed orders, then carts are moved to the Failed state, instead of creating a process exception. Enabling this toggle releases reserved inventory and redeemed coupons. Separately configure payment reversal. See [Release Resources and Reverse Payments for Failed B2B Commerce Orders](https://help.salesforce.com/s/articleView?id=commerce.comm_placeorderinteractions.htm&release=264.0.0&type=5 "You can specify that when an order fails in your B2B store, reserved resources, including inventory reservations and coupon redemptions, are automatically released. You can also configure your store to automatically reverse payments associated with the failed order.").

- **[Modify Sharing Settings to Resolve Failed Orders for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_async_configure_sharing_settings.htm&release=264.0.0&type=5)**  
    To let a Commerce admin resolve process exceptions for failed orders (PlaceOrderFailed), modify the sharing settings for the Process Exception object.
- **[Retrigger Failed Orders in a B2B Store with an Automatic Flow](https://help.salesforce.com/s/articleView?id=commerce.comm_async_deploy_retrigger_place_order_flow.htm&release=264.0.0&type=5)**  
    When an order fails (PlaceOrderFailed), a process exception record is created. As a Commerce admin, you can view the record to investigate the cause and fix it. After the record’s status is changed to Resolved, you can use the Retrigger Place Order flow to place the order gain.
- **[Resolve Asynchronous Order Failures for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_async_admin_retriggers_place_order.htm&release=264.0.0&type=5)**  
    When an asynchronous order fails with a PlaceOrderFailed exception, the exception is converted into a process exception record. You can then view the record and investigate the cause of the error. After you fix the problem and change the record’s status to Resolved, the Retrigger Place Order flow resubmits the order.
- **[Orphaned Payments in Your B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_orphanedpayments.htm&release=264.0.0&type=5)**  
    Orphan Payments Sweeper automatically reverses or refunds payments that were authorized or captured at checkout but never tied to a completed order. The sweeper prevents funds from remaining stranded when a checkout is interrupted or abandoned. For abandoned authorized payments, the sweeper reverses the authorization or refunds the captured amount. The number of days required for the reversal or refund depends on the payment method.
- **[Release Resources and Reverse Payments for Failed B2B Commerce Orders](https://help.salesforce.com/s/articleView?id=commerce.comm_placeorderinteractions.htm&release=264.0.0&type=5)**  
    You can specify that when an order fails in your B2B store, reserved resources, including inventory reservations and coupon redemptions, are automatically released. You can also configure your store to automatically reverse payments associated with the failed order.