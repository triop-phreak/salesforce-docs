---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcb1e60b2f14241cf5999b6f91be0f6890b9ff94d4a7ed95d1212c32170d3640
title: Implement Volume-Based Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/implement_volume-based_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.implement_volume-based_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c8fa225e7ae769eb1c4a3f27df7369838070623affb6c37c4bbfccfb4c1243b
description: Calculates the product price based on the discounts configured for the quantities purchased. For example, create pricing rules for a product that’s eligible for a 25% discount for 100 or more products. And a customer orders 140 products.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Implement Volume-Based Pricing

Calculates the product price based on the discounts configured for the quantities purchased. For example, create pricing rules for a product that’s eligible for a 25% discount for 100 or more products. And a customer orders 140 products.

1. From the App Launcher, find and select **LookupTables**.
2. Click **New**.
3. From Lookup Table Type, select **Decision Table**.
4. Click **Next**.
5. Specify the decision table details.
    1. Name: VolumebasedPricingDM
    2. Type: Standard
6. Create a decision matrix version.
    1. From the App Launcher, find and select **LookupTables**.
    2. Click the link of the **CMEAttributeBasedPricingDM** decision matrix for which you're creating another version.
    3. On the record page of the matrix, on the Related tab, click **New**.
    4. Enter a name and a version number for your new decision matrix version.
        
        For more information on how to create a decision matrix version, see [Create a Version of a Standard Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.create_a_new_version_of_an_existing_standard_decision_matrix.htm&type=5&language=en_US).
    5. Activate the decision matrix version.
7. Add the decision matrix to the active pricing recipe.
    1. In Setup, find and select **Pricing Recipes**.
    2. Choose the recipe that you want to add to your lookup tables.
    3. On the Price Adjustment Matrix tab, click **Modify**.
    4. Select the **CMEAttributeBasedPricingDM** lookup table.
    5. Select Price Component Type as **Custom Discount**.
8. Add constant resources.
    
    For more information on constant resources, see [Prerequisites to Build Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_build_pricing_procedures.htm&type=5&language=en_US).
    
    1. From the App Launcher, find and select **Pricing Procedures**.
    2. Open the **CMEPricingProcedure** in Pricing Procedure Builder.
    3. Click the default version of the **CMEPricingProcedure V1** pricing procedure. If the default version is active, deactivate the pricing procedure before making any edits, or use the **Save As** option to create and edit a new version of the pricing procedure.
9. Add the Volume Discount element.
    
    After the Price List element and before the Aggregate element, add a pricing element of type Volume Discount. For more information on Volume Discount, see [Volume Discount](https://help.salesforce.com/s/articleView?language=en_US&id=sf.pricing_volume_discount.htm).
    
    1. Click **Add elements** icon, and select the **Volume Discount** element from the list.
    2. In the Lookup Table Details field, search for and select your Custom Price Adjustment Matrix.
    3. Map all your variables with the context tags.
        
        ![Implement Volume-Based Pricing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/Implement_Volume-Based_Pricing.png)
10. Save and activate the **pricing procedure**.