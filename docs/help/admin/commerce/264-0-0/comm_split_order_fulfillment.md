---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 165914bfdc526084739e96d258310bb69678e472fa6c525ebe9519e7883e711d
title: Enable Order Fulfillment from Multiple Addresses for Custom Checkout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_split_order_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_split_order_fulfillment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 655e2f47ce61104cb66af8a5084bde5210494af589a8eb75e3b539589bfcac69
description: When a customer chooses to send products in one order to different addresses, you can fulfill the order from multiple locations. The Split Order Fulfillment flows create a fulfillment order for each address. You can also manually split fulfillment for an order.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Order Fulfillment from Multiple Addresses for Custom Checkout

When a customer chooses to send products in one order to different addresses, you can fulfill the order from multiple locations. The Split Order Fulfillment flows create a fulfillment order for each address. You can also manually split fulfillment for an order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Enable Split Shipping, and set up multiple delivery groups. See [Enable Split Shipping for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_split_shipping_for_commerce_stores.htm&release=264.0.0&type=5 "Let customers ship items in one order to multiple addresses in a B2B store or a Pay Now site. At checkout, customers can split a single cart into multiple shipments. You can’t use split shipping with managed checkout or with digital or subscription products.").
2. In your browser, go to the [commerce-on-lightning repo](https://github.com/forcedotcom/commerce-on-lightning/tree/ac5c6021dabef61b216d8a2a0944ee1d695fde1c/examples/b2b/checkout/create-fulfillment-orders).
3. Follow the steps in the repo to deploy and activate the flows.
    
    - Create OrderSummaryRoutingSchedule on OrderSummary event–This flow is triggered when a customer places an order and generates an order summary. It creates an Order Summary Routing Schedule record that includes the order summary ID, a status of Scheduled, and the scheduled date and time set to Current Date/Time. The flow then triggers the Create Fulfillment Orders on OrderSummaryRoutingSchedule flow.
    - Create Fulfillment Orders on OrderSummaryRoutingSchedule–This flow is triggered by the Create OrderSummaryRoutingSchedule on OrderSummary event flow. A user can also manually trigger this flow by creating an Order Summary Routing Schedule record with a Scheduled status. It triggers the Create FulFillment Orders from Order Summary Subflow.
    - Create Fulfillment Orders from Order Summary Subflow–This flow is triggered by the CreateFulfillment Orders on OrderSummaryRoutingSchedule flow. It creates corresponding FulfilmentOrder, FulfillmentOrderLineItem, FulfillmentOrderItemAdjustment, FulfillmentOrderItemTax records for each delivery group in the order.