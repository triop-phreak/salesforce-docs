---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f663febd144bc9a09b8e17c77b9f137173b995574b9f8bd4718ccb4285de28c
title: Set Up Shipping for Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_del_est_set_up_shipping.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_del_est_set_up_shipping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87d3c640a667c6a065ca519c71bc87d37ebf996f377cddeeb0d5daeceb3a5467
description: Order Management supports both managed and static shipping carriers. The managed shipping carriers are Canadian Post, FedEx, Royal Mail, UPS, and USPS. A shipping carrier method is a specific method that transports a product or order to its destination. For example, an org that uses the shipping carrier FedEx has the shipping carrier methods FedEx Overnight, FedEx Priority, and FedEx Ground.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Set Up Shipping for Order Management

Order Management supports both managed and static shipping carriers. The managed shipping carriers are Canadian Post, FedEx, Royal Mail, UPS, and USPS. A shipping carrier method is a specific method that transports a product or order to its destination. For example, an org that uses the shipping carrier FedEx has the shipping carrier methods FedEx Overnight, FedEx Priority, and FedEx Ground.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before beginning this task, make sure the [Order Fulfillment Setup section](https://help.salesforce.com/s/articleView?id=commerce.om_enable_order_management_setup.htm&release=264.0.0&type=5 "The Order Fulfillment Setup section is the landing page for all components of Commerce Delivery Service (CDS).") is enabled.

Shipping carrier data powers the Delivery Estimations feature. Order Management works directly with managed shipping carriers to provide accurate transit times. If you use a static shipping carrier with Delivery Estimations, shipping times default to the information that’s entered during shipping setup.

1. In the Carrier Management tab of Order Fulfillment Setup, click **Add a Shipping Carrier Method** or **New**.
2. Select a shipping carrier. If you don’t have any shipping carriers created, click the **Shipping Carrier** field and select **New Shipping Carrier**.
    1. Select a managed shipping carrier.
    2. Select which country your carrier ships from.
    3. Enter a name and external reference for the carrier.
    4. Click **Save**.
3. Select a Managed Shipping Carrier Method. This establishes the connection between the shipping provider’s delivery times and your org.
    
    The method is unmanaged if you leave this field empty. Leaving this field empty doesn’t impact other methods from the same shipping carrier.
4. Enter a name for your shipping carrier method.
5. Enter an external reference for your shipping carrier method.
6. Select the scope of your shipping. Scope determines whether orders ship domestically, internationally, or both.
7. Enter static shipping information, including minimum and maximum transit times and transit time units.
8. Click **Add Locations**.
    
    You can select a location group, individual locations, or both.
9. Enter and select a location or location group.
10. Select a pickup time for your locations.
11. Click **Save**.

#### See Also

- [Delivery Estimations for Order Management Overview](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_overview.htm&release=264.0.0&type=5 "Provide customers with accurate delivery times by showing delivery dates on your store’s product detail and checkout pages.")
- [Commerce Delivery Service and Order Fulfillment](https://help.salesforce.com/s/articleView?id=commerce.om_cds_overview.htm&release=264.0.0&type=5 "Configure fulfillment from start to finish by using Commerce Delivery Service (CDS).")