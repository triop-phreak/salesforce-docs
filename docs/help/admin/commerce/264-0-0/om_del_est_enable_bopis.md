---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b99649265264688c5b2d52edae710c5ba15c75fd750a4dc9c55dd500489d491
title: Enable Buy Online Pick Up in Store (BOPIS)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_del_est_enable_bopis.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_del_est_enable_bopis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d40243650a4a9bfe7e21bcd2145cb06ac718ecee9c03e10ce7fe84d1b125c37
description: The Buy Online Pick up In Store (BOPIS) feature increases flexibility and gives shoppers an option to get orders sooner.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Enable Buy Online Pick Up in Store (BOPIS)

The Buy Online Pick up In Store (BOPIS) feature increases flexibility and gives shoppers an option to get orders sooner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before beginning this task, make sure the [Order Fulfillment Setup section](https://help.salesforce.com/s/articleView?id=commerce.om_enable_order_management_setup.htm&release=264.0.0&type=5 "The Order Fulfillment Setup section is the landing page for all components of Commerce Delivery Service (CDS).") is enabled.

1. In the Location Assignments tab of Order Fulfillment Setup, to turn on BOPIS for a single location, open the action menu for your location and click **Edit location**. To turn on BOPIS for multiple locations, select your locations, open the Bulk Actions menu, and click **Edit locations**.
2. Select **Enable Buy Online, Pick Up in Store**.
3. Set a processing time and unit.
4. (Optional) Set a custom pickup time. Pickup time is calculated as hours after business hours start and hours before business hours end.
    
    For example, your business hours start at 9 AM, and you set the earliest pickup time to 1 hour. The earliest pickup time is 10 AM.
    
    1. Turn on custom pickup times. If you don’t turn on BOPIS, this option won’t have any effect.
    2. Set an earliest customer pickup time and a latest customer pickup time. The unit for pickup times is hours.
5. Click **Save**.

Next step: [Connect the Delivery Estimation Service to B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_connect_to_commerce.htm&release=264.0.0&type=5 "Create a B2C Commerce connection with Order Management so that the B2C instance can communicate with the Commerce Delivery Service.") (B2C Commerce only)

#### See Also

- [Delivery Estimations for Order Management Overview](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_overview.htm&release=264.0.0&type=5 "Provide customers with accurate delivery times by showing delivery dates on your store’s product detail and checkout pages.")