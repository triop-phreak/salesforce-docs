---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbee34bf754c27baa992c4255e26500c7c4b5a12f851748d241c660a5dbf82d2
title: Delivery Estimation Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_del_est_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_del_est_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24d00056b9498e3dbf1160b0113cb443a16512d75c0698d3ab428c727b7d9572
description: After you install, configure, and turn on both Order Management and Omnichannel Inventory, there are a few prerequisites for Delivery Estimations.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Delivery Estimation Prerequisites

After you install, configure, and turn on both Order Management and Omnichannel Inventory, there are a few prerequisites for Delivery Estimations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- Set up at least one sales channel or store and location group.
- Align the external references of your locations and shipping methods across products. For example, if your location’s external reference is SF1 in Order Management, set it to SF1 in both Commerce Delivery Services and B2C Commerce.
- Add time zone and country code information to location objects.
- [Set up](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_set_up_shipping.htm&release=264.0.0&type=5 "Order Management supports both managed and static shipping carriers. The managed shipping carriers are Canadian Post, FedEx, Royal Mail, UPS, and USPS. A shipping carrier method is a specific method that transports a product or order to its destination. For example, an org that uses the shipping carrier FedEx has the shipping carrier methods FedEx Overnight, FedEx Priority, and FedEx Ground.") at least one managed shipping carrier and method.
- Assign at least one of these permission sets to each user.
    - Order Management Operations Manager—Complete access to objects and APIs.
    - Order Management Agent—View access only.
    - Order Management Shopper—API access only.
- Turn on **Delivery Estimation Service** at **Setup** | **Feature Settings** | **Order Management** | **Setup**.
- (Optional) On the setup page, in the quick find box, go to **Order Management** | **Sharing Settings**. Set Delivery Estimation Setup to Public Read/Write for both Default Internal and Default External access.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)
    
    Note This step lets users sync a delivery estimation that they didn’t create. Without this step, only a system admin or the user who created the delivery estimation can sync it.
- (Optional) On the setup page, in the quick find box, go to **Omnichannel Inventory** and enable Omnichannel Inventory.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)
    
    Note This step lets users select a routing logic other than static.

Next step: [Configure Commerce Delivery Service for B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_configure_commerce_delivery_service.htm&release=264.0.0&type=5 "Configure the Commerce Delivery Service (CDS) Commerce App to forecast delivery dates using your fulfillment locations, real-time inventory, processing and cutoff times, and carrier transit times. The estimated delivery dates appear on the Checkout and Product Detail pages on your Storefront Next site.") (B2C Commerce only)

#### See Also

- [Delivery Estimations for Order Management Overview](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_overview.htm&release=264.0.0&type=5 "Provide customers with accurate delivery times by showing delivery dates on your store’s product detail and checkout pages.")