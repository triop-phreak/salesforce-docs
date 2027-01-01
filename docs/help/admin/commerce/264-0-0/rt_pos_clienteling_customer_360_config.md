---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03f1464afbdc9b678dae5801c4a92ff87a4c49949f5d70d8c4f04541d01b3552
title: Configure Customer 360 Clienteling for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_clienteling_customer_360_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_customer_360_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43c76bac3097450bc3287df39ae6c39a8159e8654e2596d265e02fae73e78cb4
description: Configure the connector or service that powers each Customer 360 area in the POS app, giving store associates a unified view of customer data from Commerce or Service. The configured connector or service applies only to the Customer Profile, Address, and Wish List flows.
products:
  - Commerce
release: "264"
---
# Configure Customer 360 Clienteling for Point of Sale

Configure the connector or service that powers each Customer 360 area in the POS app, giving store associates a unified view of customer data from Commerce or Service. The configured connector or service applies only to the Customer Profile, Address, and Wish List flows.

Before configuring Customer 360 in the CMS, review these integrations:

- SCAPI ERP connection configured in POS CMS. See [Configure SCAPI ERP Configuration in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi.htm&language=en_US).
- (Optional) Shopper Profile Sync configured in B2C Business Manager. If you configure this, your POS and B2C Commerce use the same customer ID. A shopper who buys online and in store is matched to one customer profile in both systems. See [Configure Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_shopper_profile_sync.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important The built-in wish list is deprecated. If you don't select a provider for Wish List, the wish list stays empty in the customer profile and customers can't add products to it. To use the wish list, select **Service Provider Integration (SPI)** or another supported provider. For details about implementing the SPI, see [Wishlist SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/references/wishlist-spi?meta=Summary).

1. In the CMS, go to **Integrations** | **Customer 360 Configuration**.
2. For each module, select a provider or connector:
    
    - **Customer Profile** - Basic customer information including name, contact details, and preferences
    - **Wish List** - Customer's saved items and product preferences
    - **Online Cart** - Customer's current online shopping cart contents
    - **Address** - Customer's shipping and billing addresses
    - **Order History** - Customer's past purchases and transactions
    - **Loyalty** - Customer loyalty membership and points balance
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)
    
    Note Selecting Commerce for the customer profile automatically applies to wish list, online cart, and address modules. Selecting Service lets you choose SPI for wish list and Service for address. Service doesn't support online cart.
3. Review the configuration status for each module.
4. Save your changes.

![Customer 360 Configuration settings in the CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_clienteling_customer_360_config.png)

#### See Also

- [_Salesforce Help:_ Manage Clienteling for Point of Sale (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_manage_clienteling.htm&language=en_US)