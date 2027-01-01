---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e54abd08708e7534114ad5409b0562b8440b0cd1de6018e105a72df04233bc4
title: Set Up and Activate Omnichannel Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_implement_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_implement_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15d83408417c75bb35a82ae9874d3f935709b4bae1040618bed8fce795f732eb
description: Follow these steps to understand, set up, and integrate Salesforce Omnichannel Inventory.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Set Up and Activate Omnichannel Inventory

Follow these steps to understand, set up, and integrate Salesforce Omnichannel Inventory.

- **[Run the Commerce Setup Assistant](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_run_setup_b2b_d2c.htm&release=264.0.0&type=5)**  
    Use the Commerce Setup Assistant to configure Omnichannel Inventory. If you’ve already set up Commerce, run the setup assistant to update settings with optimized values. Other manual steps are required to complete the implementation.
- **[Assign Permission Sets in Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_assign_permission_sets_b2b_d2c.htm&release=264.0.0&type=5)**  
    There are three permission sets in Omnichannel Inventory, the inventory manager, the retail manager, and the merchandiser. The inventory manager has the widest range of access, including read and write permisssion to both inventory and location management. The retail manager has read and write permission to inventory data. The merchandiser only has read permission to inventory data.
- **[Add Locations and Location Groups](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_add_locations_b2b_d2c.htm&release=264.0.0&type=5)**  
    Omnichannel Inventory is an external system that must know what location and location groups exist so it can track inventory properly. Set up your location graph by creating locations and location groups in your Salesforce org and committing them.
- **[Add the Inventory Reservation Component to the Checkout Page (Deprecated)](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_add_to_checkout_page_b2b_d2c.htm&release=264.0.0&type=5)**  
    The Checkout Inventory Reservation component was deprecated in Summer ‘25. This component is no longer available in Experience Builder for new implementations. If you have an existing inventory reservation flow that uses this component before Summer ‘25, the component functions as designed. If you remove the component from the Checkout page, you won’t be able to re-add it.
- **[Activate Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_activate_b2b_d2c.htm&release=264.0.0&type=5)**  
    Inventory availability in your store is only considered when the inventory integration is configured and turned on.
- **[Configure Provider Settings for Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_configure_provider_b2b_d2c.htm&release=264.0.0&type=5)**  
    Before integrating inventory with your store, configure inventory provider settings.