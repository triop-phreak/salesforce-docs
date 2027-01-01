---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffe51409780fad23e226dd0fd2aaf1b829100256d713c39da0d53dec348067d3
title: Change Shipping Details for a Fulfillment Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_update_shipping_details_for_a_fulfillment_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_update_shipping_details_for_a_fulfillment_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07ebb833fca71bb67babb8aa8e227d84fcd9687d5a41a7b8304fc023f8b9879c
description: You can change the shipping method and shipping address at any time before an order is fulfilled.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Change Shipping Details for a Fulfillment Order

You can change the shipping method and shipping address at any time before an order is fulfilled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From the Navigation bar, open the Fulfillment Orders list view page.
2. Select a fulfillment order number, and open the corresponding fulfillment order record.
    
    You can also open a fulfillment order directly from the associated order summary.
3. On the upper right of the Fulfillment Order page, click ![The Action menu drop-down arrow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/actions_button.png) and select **Edit**.
4. Enter the new shipping details.
5. Save your changes.

By default, the fulfillment order and order product summary aren’t updated to reflect changes to shipping costs and tax amounts that result from the shipping updates. You can use customization to update shipping costs, but tax updates to the fulfillment order aren't supported.

#### See Also

- [Order Fulfillment](https://help.salesforce.com/s/articleView?id=commerce.om_order_fulfillment.htm&release=264.0.0&type=5 "The order fulfillment process streamlines the allocation, assignment, picking, packing, and shipment of order items.")