---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec4221f41cce0dac30d1e51f2dec918d6f67105586b69de08a2f92807786d605
title: Event Family DMO Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_engagement_events_integration_dmo_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_integration_dmo_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e15b45e048e629a19e55788327ffea1900ab056f123d98237bc56f6d77aba93f
description: Each event family maps to specific Data Model Objects (DMOs) in Data 360. When B2C Commerce captures engagement events, it transforms that data into standardized DMO fields that Data 360 can process. Each event family has distinct mappings based on the type of customer interaction.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Event Family DMO Mappings

Each event family maps to specific Data Model Objects (DMOs) in Data 360. When B2C Commerce captures engagement events, it transforms that data into standardized DMO fields that Data 360 can process. Each event family has distinct mappings based on the type of customer interaction.

Each family mapping reference includes:

- Source fields from B2C Commerce
- Target DMO fields in Data 360
- Field requirements (required or optional)
- Data transformations applied during mapping

- **[Cart Management Family DMO Mappings](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_cart_management_family_dmo_mappings.htm&release=264.0.0&type=5)**  
    Cart Management interactions capture when B2C Commerce customers add products to their shopping cart (`cart-add`), remove products from their cart (`cart-remove`), or modify quantities and product options (`cart-update`). These interactions map to two DMOs: ShoppingCartEngagement for the cart-level event and ShoppingCartProductEngagement for individual product line items.
- **[Checkout Process Family](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_checkout_process_family_dmo_mappings.htm&release=264.0.0&type=5)**  
    Checkout Process interactions capture when B2C Commerce customers initiate checkout (`checkout-begin`), progress through checkout stages (`checkout-step`), provide contact information (`checkout-contact-info`, deprecated), create accounts during checkout (`checkout-user-register`), and submit final orders (`checkout-submit`). These interactions map to WebsiteEngagement DMO for checkout events, plus Individual, ContactPointEmail, ContactPointPhone, and ContactPointAddress DMOs for customer data capture.
- **[Customer Profile Management Family](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_customer_profile_family_dmo_mappings.htm&release=264.0.0&type=5)**  
    Customer Profile Management interactions capture new B2C Commerce customer account creation (`user-register`) and profile modifications (`update-user-profile`). These interactions map to five DMOs: Individual for core customer identity, ContactPointEmail for email addresses, ContactPointPhone for phone numbers, ContactPointAddress for physical addresses, and PartyIdentification for cross-system identity linking.
- **[Order Processing Family](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_order_processing_family_dmo_mappings.htm&release=264.0.0&type=5)**  
    Order Processing interactions capture when B2C Commerce orders are successfully processed and accepted (`order-accepted`). This interaction maps to ProductOrderEngagement DMO for order completion events, and can also update customer profile data through Individual and ContactPoint objects.
- **[Product Discovery Family](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_product_discovery_family_dmo_mappings.htm&release=264.0.0&type=5)**  
    Product Discovery interactions capture when B2C Commerce customers perform product searches (`search`), view product detail pages (`catalog-object-view-start`), and see product impressions (`catalog-object-impression`). These interactions map to two DMOs: WebSearchEngagement for search activities, and ProductBrowseEngagement for product viewing and browsing.
- **[Content Engagement Family](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_content_engagement_family_dmo_mappings.htm&release=264.0.0&type=5)**  
    Content Engagement captures a single interaction, `page-view`, recorded each time a shopper loads a B2C Commerce storefront page. This browser-side interaction maps to the WebsiteEngagement DMO using the Browser2Server integration type.
- **[Wishlist Management Family](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_wishlist_managment_family_dmo_mappings.htm&release=264.0.0&type=5)**  
    Wishlist Management interactions capture when B2C Commerce customers save products for later (`wish-list-add`) and remove items from their wishlist (`wish-list-remove`). These interactions map to WebsiteEngagement DMO for wishlist interactions.