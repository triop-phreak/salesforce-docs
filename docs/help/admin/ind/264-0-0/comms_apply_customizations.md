---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7addc8904f1a7f17937de2baeed405fcb09022b93b939a8c2ef304fa87775a1
title: Apply Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_apply_customizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_apply_customizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe71dcf6c94e78fc1a1143129f811470647ffe40243cf50109f7acb6bea0f483
description: Customize the Industries CPQ UI using the additionalCustomJson parameter in the cpqCartTab component. Follow these steps and sample code snippets to implement and manage customizations in Industries CPQ effectively.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Apply Customizations

Customize the Industries CPQ UI using the additionalCustomJson parameter in the cpqCartTab component. Follow these steps and sample code snippets to implement and manage customizations in Industries CPQ effectively.

1. In Setup, open the Object Manager.
2. In the Quick Find box, enter order, and then select **Order**.
3. Click **Lightning Record Pages** and then select **Order Record Page**.
4. Click **Edit Page**.
    
    ![Apply customization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/apply_customization_screenshot_zero.png)
5. Navigate to the **Cart** tab and select the **cpqCartTab** component.
    
    ![Apply customizations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/apply_cust_one.png)
6. Use additionalCustomJson within the cpqCartTab component to apply various customizations, including:
    
    [Additional Line Item Fields](https://help.salesforce.com/s/articleView?id=ind.coms_additional_line_item_fields.htm&type=5&language=en_US)
    
    [Additional Line Item Actions](https://help.salesforce.com/s/articleView?id=ind.comms_additional_line_item_actions.htm&type=5&language=en_US)
    
    [Additional Global Actions](https://help.salesforce.com/s/articleView?id=ind.comms_additional_global_actions.htm&language=en_US)
    
    [Additional Catalog Product Actions and Fields](https://help.salesforce.com/s/articleView?id=ind.comms_additional_catalog_product_actions_and_fields.htm&type=5&language=en_US)
    
    [Additional Lookup or Other Line Item (OLI) Fields in Additional Settings](https://help.salesforce.com/s/articleView?id=ind.comms_additional_lookup_or_other_line_item_oli_fields_in_additional_settings.htm&type=5&language=en_US)
    
    [Additional Fields for Promotions and Discounts](https://help.salesforce.com/s/articleView?id=ind.comms_cme_additional_fields_for_the_promotions_and_discounts.htm&release=264.0.0&type=5 "You can add your own custom fields to the promotions and discounts which are displayed.")

- **[Additional Line Item Fields](https://help.salesforce.com/s/articleView?id=ind.coms_additional_line_item_fields.htm&release=264.0.0&type=5)**  
    The Additional Line Item Fields customization in Industries CPQ (Configure, Price, Quote) adds fields to the Products in Cart section, providing sales representatives with detailed product information for a more informative cart view.
- **[Additional Line Item Actions](https://help.salesforce.com/s/articleView?id=ind.comms_additional_line_item_actions.htm&release=264.0.0&type=5)**  
    Learn how to define and implement custom actions for line items in Industries CPQ (Configure, Price, Quote) using Lightning Web Components (LWC). This setup enables users to trigger specific actions on individual line items within the cart, tailored to business requirements.
- **[Additional Global Actions](https://help.salesforce.com/s/articleView?id=ind.comms_additional_global_actions.htm&release=264.0.0&type=5)**  
    Learn how to set up and use more global actions for cart tab changes in Industries CPQ (Configure, Price, Quote) using Lightning Web Components (LWC). This setup enables users to add new buttons to the carts for specific actions as per their business requirements.
- **[Additional Catalog Product Actions and Fields](https://help.salesforce.com/s/articleView?id=ind.comms_additional_catalog_product_actions_and_fields.htm&release=264.0.0&type=5)**  
    Use the additionalCustomJson setting in the Lightning Web Components CPQ UI to add custom buttons and fields to the Catalog Panel for Products, Promotions, and Discounts.
- **[Additional Lookup or Other Line Item (OLI) Fields in Additional Settings](https://help.salesforce.com/s/articleView?id=ind.comms_additional_lookup_or_other_line_item_oli_fields_in_additional_settings.htm&release=264.0.0&type=5)**  
    This section explains how to configure specific line item and lookup fields for display in the Additional Settings panel of the CPQ interface using the additionalCustomJson configuration.
- **[Additional Fields for Promotions and Discounts](https://help.salesforce.com/s/articleView?id=ind.comms_cme_additional_fields_for_the_promotions_and_discounts.htm&release=264.0.0&type=5)**  
    You can add your own custom fields to the promotions and discounts which are displayed.