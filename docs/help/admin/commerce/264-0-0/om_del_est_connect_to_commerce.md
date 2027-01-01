---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2f75cb6fa754ee5e2dc8b018e3048930f5eed650923048edd65ba8894131ae3
title: Connect the Delivery Estimation Service to B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_del_est_connect_to_commerce.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_del_est_connect_to_commerce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38cab02b9f4e1acd5a155a054af9cdc2587f7ba62a5adf1dac8761b80ad34280
description: Create a B2C Commerce connection with Order Management so that the B2C instance can communicate with the Commerce Delivery Service.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Connect the Delivery Estimation Service to B2C Commerce

Create a B2C Commerce connection with Order Management so that the B2C instance can communicate with the Commerce Delivery Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before beginning this task, make sure the [Order Fulfillment Setup section](https://help.salesforce.com/s/articleView?id=commerce.om_enable_order_management_setup.htm&release=264.0.0&type=5 "The Order Fulfillment Setup section is the landing page for all components of Commerce Delivery Service (CDS).") is enabled.

1. From Setup, in the Quick Find box, enter B2C Commerce Connections, and then select **B2C Commerce Connections**.
2. In the Tenant Connections section, click **New Connection**.
    1. Enter a descriptive name for the connection.
    2. Enter your B2C Commerce realm instance ID.
        
        To get your instance ID, log in to B2C Commerce Business Manager and go to **Administration** | **Global Preferences** | **Salesforce Order Management Configuration.** The Tenant ID is the instance ID.
    3. Click **Save**.
3. Move Commerce Delivery Service to the Selected Connection Type list, and click **Save**.

Next step: [Configure Delivery Estimation for a B2C Store](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_config_for_b2c_store.htm&release=264.0.0&type=5 "Connect the Commerce Delivery Service to your B2C store and implement the delivery estimation service for checkout. Use this section as a guideline only. Your configuration may differ.") (B2C Commerce only)

#### See Also

- [Delivery Estimations for Order Management Overview](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_overview.htm&release=264.0.0&type=5 "Provide customers with accurate delivery times by showing delivery dates on your store’s product detail and checkout pages.")