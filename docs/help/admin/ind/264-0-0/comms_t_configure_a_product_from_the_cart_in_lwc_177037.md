---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12d3a0fe9a3c3ab8763dc137a6c67320df70af4c4553c5d7f69dc0d978a2f9ea
title: Configure a Product from the Cart in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configure_a_product_from_the_cart_in_lwc_177037.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_product_from_the_cart_in_lwc_177037.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bb1dce8cb080c75585da740e91af7e104be577043beb6dbe0c2a3481163e1d9
description: You can configure a product in the Industries CPQ Cart. Though you can configure products before adding them to the Cart, you can configure them in the Cart. For example, you added a promotion before adding the products, or the product's original configuration requires an update.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure a Product from the Cart in LWC

You can configure a product in the Industries CPQ Cart. Though you can configure products before adding them to the Cart, you can configure them in the Cart. For example, you added a promotion before adding the products, or the product's original configuration requires an update.

If a required attribute is missing, an alert message appears at the top of the cart and the alert icon highlights the product to configure. There's one cart-level message per bundle (or root item ID). The cart-level message can call the action `getCartsItemsById`, which fetches the entire hierarchy of the root item.

![Alert](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_product_alert.png)

1. Click the vertical ellipsis for the product and select **Configure**.
2. Find and update attributes or fields with a red asterisk that aren't set.
    
    Changes are automatically saved.
    
    ![Missing Attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_product_config_attribute.png)
    
    For example, when you configure a unit rate in a commodity product, the **Usage Attribute** lets you estimate the energy consumption to give a forecast of the price.
3. When you finish configuring the product, click the X to close the dialog.