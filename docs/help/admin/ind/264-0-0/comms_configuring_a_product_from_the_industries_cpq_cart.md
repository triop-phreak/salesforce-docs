---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1724f53994e986ab6fe7e63993e3fefd60a3f8fe6332a47509f542e02a11fce
title: Configuring a Product from the Industries CPQ Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuring_a_product_from_the_industries_cpq_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuring_a_product_from_the_industries_cpq_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17a16b4fce4c37dd40888d57ec9fcc620f2f2b90ce579f544f45c22f334ce81b
description: Learn how to configure a product using the Industries CPQ Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configuring a Product from the Industries CPQ Cart

Learn how to configure a product using the Industries CPQ Cart.

If a required attribute is missing, an error message appears at the top of the cart and the eye icon is highlighted. To fix the error, click the down arrow for the line item and select **Configure**. This feature is called Take Me There. An error message appears at the cart level and at the line item attribute level. There is one cart-level message per root item ID. That is, at the cart level, there is one error message per bundle. The cart-level message can call the action `getCartsItemsById`, which fetches the entire hierarchy of the root item.

!['Required attribute missing...' message.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce__cart__takemetheremessage.jpg)

1. Click the down arrow for the line item and select **Configure**.
    
    The criteria you can configure depend on the line item.
    
    ![Line Item Details window showing a Mobile Handset product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_lineitemdetails_iphone6s.jpg)
    
    ![Configuring a unit rate in a commodity product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/configureproductenergy.png)
    
    For example, when you configure a unit rate in a commodity product, the **Usage Attribute** lets you estimate the energy consumption to give a forecast of the price.
2. When you are finished configuring the product, click **Close**.