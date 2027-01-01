---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f318978815902e3b48ef5b7f51477395b73dc7b22de471490eb4045d739bea6
title: Enable and Sync a Delivery Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_del_est_sync_to_cds.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_del_est_sync_to_cds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01a9abe0460d204a282cce9b61321475d8d4265255978a79c2f95c88375fa7af
description: After you’ve configured estimations and shipping, and you’ve connected Commerce Delivery Services to B2C Commerce as necessary, enable your delivery estimation.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Enable and Sync a Delivery Estimation

After you’ve configured estimations and shipping, and you’ve connected Commerce Delivery Services to B2C Commerce as necessary, enable your delivery estimation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before beginning this task, make sure the [Order Fulfillment Setup section](https://help.salesforce.com/s/articleView?id=commerce.om_enable_order_management_setup.htm&release=264.0.0&type=5 "The Order Fulfillment Setup section is the landing page for all components of Commerce Delivery Service (CDS).") is enabled.

Make sure all your location objects have timezone and country code added before syncing.

1. In the Delivery Estimations tab of Order Fulfillment Setup, for the delivery estimation you’re syncing, open the action menu and click **Enable**.
2. To sync your delivery estimation, click **Sync**.

Next step: [Configure Processing Times for Order Management Delivery Estimations](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_processing_time.htm&release=264.0.0&type=5 "Fulfillment times can vary depending on the product and the location fulfilling the order. Define processing times at the location level, category level, item level, or a combination. This granular level of processing data provides more accurate delivery estimates.")

#### See Also

- [Delivery Estimations for Order Management Overview](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_overview.htm&release=264.0.0&type=5 "Provide customers with accurate delivery times by showing delivery dates on your store’s product detail and checkout pages.")