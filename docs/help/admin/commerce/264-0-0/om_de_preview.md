---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1eb25d1fd87e4da35d6c0a06abcc96d759612c2cac203040c5dd47d76971798
title: Preview a Delivery Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_de_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_de_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58778074832283729b217a0ac49fda2fe5ec3e2dcc4f64e4d71e47c8acb03df6
description: After you configure your delivery estimations, use the preview function to see how long it could take to ship and fulfill various items across your org. You can also preview when an order will arrive when a shopper creates an Buy Online Pickup in Store (BOPIS) order.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Preview a Delivery Estimation

After you configure your delivery estimations, use the preview function to see how long it could take to ship and fulfill various items across your org. You can also preview when an order will arrive when a shopper creates an Buy Online Pickup in Store (BOPIS) order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before beginning this task, make sure the [Order Fulfillment Setup section](https://help.salesforce.com/s/articleView?id=commerce.om_enable_order_management_setup.htm&release=264.0.0&type=5 "The Order Fulfillment Setup section is the landing page for all components of Commerce Delivery Service (CDS).") is enabled.

1. In the Preview tab of Order Fulfillment Setup, open either the Delivery Estimations or the Buy Online Pickup in Store tab.
2. Select a Delivery Estimation or BOPIS estimation, a country, and a postal code. For BOPIS, also select a radius around the pickup location and a maximum number of locaitons for BOPIS to search.
    
    Order Management uses either managed or static shipping information to predict delivery dates. Managed shipping gets information directly from the shipping carriers, but is only available in the USA, the UK, and Canada.
3. Optionally, expand the Advanced Settings section and provide more information.
    1. Choose whether to use a specific shipping method or all available shipping methods.
    2. Select the date and time that the order is placed.
    3. Enter a list of locations to include or exclude from the fulfillment.
4. Select products and, optionally, which categories those products are sourced from. Then click **Save**.
5. Click **Preview**.

The Results window provides you with all the considerations used in predicting the delivery date range.

#### See Also

- [Delivery Estimations for Order Management Overview](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_overview.htm&release=264.0.0&type=5 "Provide customers with accurate delivery times by showing delivery dates on your store’s product detail and checkout pages.")