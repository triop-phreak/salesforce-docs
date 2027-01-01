---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9edd2abf8c7fe8ef0571ad7e59856f96949d8055fefb954cb4abd1628232a04
title: Configure Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3ab1c477068d7ec7ca8663b7703140e652a60e1ab3a4abe61f46d3434cec6d3
description: Customize Industries CPQ configuration settings to best support your business needs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Industries CPQ

Customize Industries CPQ configuration settings to best support your business needs.

- **[Add Multisite Custom Record Types to Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_add_multisite_custom_record_types_to_industries_cpq_in_lwc.htm&release=264.0.0&type=5)**  
    To use the Lightning Web Components interface for Industries CPQ, create UI containers for the group member types that Industries CPQ support by default. The group member types include quote records, service accounts, and subscriber accounts. Also, make the Opportunity field visible to users.
- **[Add Multi-Site Custom Record Types to Opportunity Records](https://help.salesforce.com/s/articleView?id=ind.comms_add_multi_site_custom_record_types_to_opportunity_records.htm&release=264.0.0&type=5)**  
    By default, the Salesforce opportunity record page doesn't display custom multi-site records such as service points and locations. To manage these records and create groups using them, add these records to the opportunity record page using the Lightning App Builder.
- **[Enable the Industries CPQ Cart in Experience Cloud](https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_industries_cpq_cart_in_experience_cloud_.htm&release=264.0.0&type=5)**  
    Starting in Winter '23, you can add the Industries CPQ in LWC Cart to your sites in Experience Cloud. Users accessing your sites can then create quotes or orders using products from a selected price list.
- **[Examples of LWC Customizations for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_examples_of_lwc_customizations_for_industries_cpq.htm&release=264.0.0&type=5)**  
    One important component of Industries CPQ in LWC is the Cart component which displays all the items in the cart. By default, the Cart shows the Name, Product Version, Quantity, Prices and Menu actions for each product or line items.
- **[Setting Up Your CPQ Configuration Settings](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_your_cpq_configuration_settings.htm&release=264.0.0&type=5)**  
    You can configure many custom settings that control configure, price, quote (CPQ) features and behaviors.
- **[Workaround for Non-Working Actions in Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_workaround_for_non_working_actions_in_industries_cpq_in_lwc.htm&release=264.0.0&type=5)**  
    Some actions (Amendment History and Status Notifications) require a namespace definition to work properly. To make these actions work, include the namespace within the action's target URL. After this edit, the datapack system tokenizes the namespace so that the action's URL works across deployments.