---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a89da25a6749fdd0f270c8252f4af3385189307616144e6ff5c80abcd248225
title: Store Fulfillment App Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_store_fulfillment_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_store_fulfillment_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b56913f636698c7ce6cb00194429ed13e8d07cac0e628dabd7c7f3b940b72336
description: The Store Fulfillment app provides guided workflows that walk store associates through the process of picking and packing each order. Store associates can indicate how much of each item they can fulfill and how much they can pack. They can also track the items that they can’t fulfill and the reasons for rejection. Access to the site is controlled using the Identity User license. After the Identity User license is configured, create accounts for your store associates and assign the license to them.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Store Fulfillment App Setup

The Store Fulfillment app provides guided workflows that walk store associates through the process of picking and packing each order. Store associates can indicate how much of each item they can fulfill and how much they can pack. They can also track the items that they can’t fulfill and the reasons for rejection. Access to the site is controlled using the Identity User license. After the Identity User license is configured, create accounts for your store associates and assign the license to them.

1. **[Set Up a Store Fulfillment Site](https://help.salesforce.com/s/articleView?id=commerce.om_create_site_for_store_fulfillment.htm&release=264.0.0&type=5)**  
    The Store Fulfillment template guides you through creating a fulfillment site. After you set up your site, make it accessible to anyone with the Identity User license.
2. **[Configure Object and Field-Level Security for the Store Fulfillment Application](https://help.salesforce.com/s/articleView?id=commerce.om_configure_object_level_security.htm&release=264.0.0&type=5)**  
    After your site is set up and ready to use, give store associates and other users access to the fields used by the application.
3. **[Provide Access to Store Fulfillment Apex Classes](https://help.salesforce.com/s/articleView?id=commerce.om_provide_access_to_store_fulfillment_apex_class.htm&release=264.0.0&type=5)**  
    The Store Fulfillment app uses an Apex class and Visualforce page for the pick ticket generation and picking process. Configure your user profiles to access these items.
4. **[Configuring Shipping Labels for the Store Fulfillment App](https://help.salesforce.com/s/articleView?id=commerce.om_shipping_labels_for_store_fulfillment_app.htm&release=264.0.0&type=5)**  
    To let store associates view and print shipping labels for a packed order, configure the logic for the app. If the logic isn’t configured, the labels don’t show, and store associates see an empty page. The Store Fulfillment app contains placeholder logic to facilitate creating shipping labels.
5. **[Configure Rejection Reasons](https://help.salesforce.com/s/articleView?id=commerce.om_configure_rejection_reasons.htm&release=264.0.0&type=5)**  
    If a store associate can’t pick an item, they can select a reason for rejection. The options are Damaged, Just Sold, Out of Packing Supplies, Out of Stock, and Other. You can also create your own reasons.
6. **[Configure Store Associate Users](https://help.salesforce.com/s/articleView?id=commerce.om_configure_store_associate.htm&release=264.0.0&type=5)**  
    Set up your store associates and assign them the necessary permission set to access the store fulfillment app.
7. **[Assign an Associate to a Location](https://help.salesforce.com/s/articleView?id=commerce.om_assign_associate_to_location.htm&release=264.0.0&type=5)**  
    To process orders, assign a store associate to at least one location.

#### See Also

- [Store Fulfillment Application Overview](https://help.salesforce.com/s/articleView?id=commerce.om_store_fulfillment_app.htm&release=264.0.0&type=5 "The Store Fulfillment app gives you quick and easy access to each step of the fulfillment process: selecting a store, finding new orders for the store, creating a ticket for one or more orders, picking or rejecting items, and packing them up or shipping them out.")