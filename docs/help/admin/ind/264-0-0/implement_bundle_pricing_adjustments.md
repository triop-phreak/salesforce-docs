---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 127fd878b517d53207210e59aff6f138db1f02171884f1b5fa0a089a5d3c130d
title: Implement Bundle Pricing Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/implement_bundle_pricing_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.implement_bundle_pricing_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 626ee4673de0a67e2160b9c23e3cf70c59f60627f84411ac36e87c18c1d64353
description: The Bundle-Based Price element determines the price of a product by applying discounts to a group of products sold together as a bundle.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Implement Bundle Pricing Adjustments

The Bundle-Based Price element determines the price of a product by applying discounts to a group of products sold together as a bundle.

1. From the App Launcher, find and select **LookupTables**.
2. Click **New**.
3. From Lookup Table Type, select **Decision Table**.
4. Click **Next**.
5. Specify the decision table details.
    1. Name: CMEBundlePricingAdjustmentDM
    2. Type: Standard
6. Create a decision matrix version.
    1. From the App Launcher, find and select **LookupTables**.
    2. Click the link of the **CMEBundlePricingAdjustmentDM** decision matrix for which you're creating another version.
    3. On the record page of the matrix, on the Related tab, click **New**.
    4. Enter a name and a version number for your new decision matrix version.
        
        For more information on how to create a decision matrix version, see [Create a Version of a Standard Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.create_a_new_version_of_an_existing_standard_decision_matrix.htm&type=5&language=en_US).
    5. Activate the decision matrix version.
7. Add the decision matrix to the active pricing recipe.
    1. In Setup, find and select **Pricing Recipes**.
    2. Choose the recipe that you want to add to your lookup tables.
    3. On the Price Adjustment Matrix tab, click **Modify**.
    4. Select the **CMEBundlePricingAdjustmentDM** lookup table.
    5. Select Price Component Type as **Custom Discount**.
8. Add constant resources.
    
    For more information on constant resources, see [Prerequisites to Build Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_build_pricing_procedures.htm&type=5&language=en_US).
    
    1. From the App Launcher, find and select **Pricing Procedures**.
    2. Open the **CMEPricingProcedure** in Pricing Procedure Builder.
    3. Click the default version of the **CMEPricingProcedure V1** pricing procedure. If the default version is active, deactivate the pricing procedure before making any edits, or use the **Save As** option to create and edit a new version of the pricing procedure.
    4. On the Resource Manager panel, click **Add Resource**.
    5. Add another resource of type Constant named **InclusivePriceIsFalse**, with a data type of**Boolean** and a default value **False**.
9. Add the Bundle- Based Price element.
    
    After the Price List element and before the Aggregate element, add a pricing element of type Bundle-Based Price. For more information on Bundle-based price, see [Bundle-Based Price](https://help.salesforce.com/s/articleView?id=ind.pricing_bundle_based_price.htm&type=5&language=en_US).
    
    ![Implement Bundle -Based Pricing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/Implement_Bundle_Pricing_Adjustments.png)
    
    1. Click **Add elements** icon, and select the **Bundle-Based Price** element from the list.
    2. In the Lookup Table Details field, search for and select your Custom Bundle-Based Price.
    3. Map all your variables with the context tags.
10. Save and activate the **pricing procedure**.