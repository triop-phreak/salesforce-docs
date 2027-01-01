---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 377eb722f66ad2a0b44e4f77ee8a1858966b4f036c8bbbe54e745c91ba710c8d
title: Implement Asset-Based Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/implement_asset_based_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.implement_asset_based_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f4e1b3bd04b81618fb078ca0054abd5784f64343a0a6353cce2ec4c6e508eb8
description: Changing an asset to an order or a quote initiates a guided process that moves one or more assets between service locations.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Implement Asset-Based Orders

Changing an asset to an order or a quote initiates a guided process that moves one or more assets between service locations.

For more information on Asset-based ordering, see [Asset-Based Ordering](https://help.salesforce.com/s/articleView?id=ind.comms_asset_based_ordering.htm&language=en_US).

1. From the App Launcher, find and select **LookupTables**.
2. Click **New**.
3. From Lookup Table Type, select **Decision Table**.
4. Click **Next**.
5. Specify the decision table details.
    1. Name: AssetPriceSettingFeatureDM
    2. Type: Standard
6. Create a decision matrix version.
    1. From the App Launcher, find and select **LookupTables**.
    2. Click the link of the **AssetPriceSettingFeatureDM**decision matrix for which you're creating another version.
    3. On the record page of the matrix, on the Related tab, click **New**.
    4. Enter a name and a version number for your new decision matrix version.
    5. Specify CartItemAction (Text), PricingVariableCode (Text), and PriceSetting (Text) as the input fields.
    6. Specify Charges (Currency) as the output field.
        
        For more information on how to create a decision matrix version, see [Create a Version of a Standard Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.create_a_new_version_of_an_existing_standard_decision_matrix.htm&type=5&language=en_US).
    7. Activate the decision matrix version.
7. Add the decision matrix to the active pricing recipe.
    1. In Setup, find and select **Pricing Recipes**.
    2. Choose the recipe that you want to add to your lookup tables.
    3. On the Price Adjustment Matrix tab, click **Modify**.
    4. Select the **AssetPriceSettingFeatureDM** lookup table.
    5. Select Price Component Type as **Custom Discount**.
8. Add constant resources.
    
    For more information on constant resources, see [Prerequisites to Build Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_build_pricing_procedures.htm&type=5&language=en_US).
    
    1. From the App Launcher, find and select **Pricing Procedures**.
    2. Open the **CMEPricingProcedure** in Pricing Procedure Builder.
    3. Click the default version of the **CMEPricingProcedure V1** pricing procedure. If the default version is active, deactivate the pricing procedure before making any edits, or use the **Save As** option to create and edit a new version of the pricing procedure.
    4. On the Resource Manager panel, **click Add Resource**.
    5. Add a resource of type Constant named **Inclusive**, with a data type of **Text** and a default value of **Override**.
9. Add the Price Adjustment Matrix pricing element.
    
    After the Price List element and before the Aggregate element, add a pricing element of type Price Adjustment Matrix. For more information on Price Adjustment Matrix, see [Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_price_adjustment_matrix.htm&type=5&language=en_US).
    
    1. Click **Add elements** icon, and select the **Price Adjustment Matrix** element from the list.
    2. In the Lookup Table Details field, search for and select your Custom Price Adjustment Matrix.
    3. Map all your variables with the context tags.
        
        ![Implement Asset-Based Orders](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/Asset-Based_Orders.png)
10. Save and activate the **pricing procedure**.