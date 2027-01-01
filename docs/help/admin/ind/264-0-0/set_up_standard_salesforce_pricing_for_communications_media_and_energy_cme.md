---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a11d21729e881bb80abf286e935378e5ee0a77e48343392e0a70abfbb9db8811
title: Set Up Standard Salesforce Pricing for Communications, Media, and Energy (CME)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_standard_salesforce_pricing_for_communications_media_and_energy_cme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_standard_salesforce_pricing_for_communications_media_and_energy_cme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85990074fe77d47cc3af73244a327481f3092d6e0d0310cc1984cec143439a29
description: Salesforce Pricing is a comprehensive, reliable, and user-friendly pricing solution. With Salesforce Pricing, your users can create customized price adjustment methods that define how discounts are applied to your products and services. Pricing procedures help you create precise formulas for calculating the final net price, and provide complete visibility into the pricing calculation process.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up Standard Salesforce Pricing for Communications, Media, and Energy (CME)

Salesforce Pricing is a comprehensive, reliable, and user-friendly pricing solution. With Salesforce Pricing, your users can create customized price adjustment methods that define how discounts are applied to your products and services. Pricing procedures help you create precise formulas for calculating the final net price, and provide complete visibility into the pricing calculation process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note If you're facing issues with bulk asset repricing with context rules, we recommend enabling the CPQ Config Setting AssetRepriceWithContextRule. We've enhanced this feature to correctly handle multiple context rules on Price List Entries (PLEs), which will resolve the issues you're seeing in the bulk repricing flow.

1. Enable Context Definitions. Grant users access to Context Service objects and features. For more information, see [Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).
2. Enable Salesforce Pricing. Use Price Waterfall to provide insights and reasons for every step of the pricing process.
    1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Salesforce Pricing Setup**.
    2. Turn on **Price Waterfall**. For more information, see [Setup Objects for Price Waterfall](https://help.salesforce.com/s/articleView?id=ind.pricing_view_setup_objects_price_waterfall.htm&type=5&language=en_US) and [Enable Price Waterfall](https://help.salesforce.com/s/articleView?id=ind.pricing_enable_price_waterfall.htm&type=5&language=en_US)
    3. From the App Launcher, find and select **Vlocity CMT Administration**.
    4. Click **Enable Features**.
    5. Turn on **Standard Salesforce libraries** and **cache with the CPQ Cart-Based APIs**.
3. CME Admin Setup for Salesforce Pricing.
    1. In the CMT Admin Console, enable the **Salesforce Pricing toggle** under Enable Features (confirm the Standard Cart Feature is also enabled).
    2. Go to EPC Jobs and run the **Compile Jobs** to complete the setup.
4. Run Compile Jobs.
    1. From the App Launcher, find and select the **Vlocity CME Admin app**.
    2. Click **Vlocity CMT Administration**.
    3. Under Admin Console, click **EPC Jobs**.
    4. Run **Compile jobs**.
5. Verify if the CMETransactionContext context definition is available in your org.
    1. From Setup, in the Quick Find box, enter Context Definitions, and then select **Context Definitions**.
    2. Check if the CMETransactionContext context definition is available. If you aren’t able to this context definition, contact Salesforce Customer Support for help.
6. Create a pricing recipe with the name CMEPricingRecipe.
    
    You can use the default pricing recipe with the Salesforce Pricing solution or create a custom pricing recipe. An org can have only one active recipe. For more information on how to create a pricing recipe, see [Create a Pricing Recipe](https://help.salesforce.com/s/articleView?id=ind.pricing_create_new_pricing_recipe.htm&type=5&language=en_US).
7. Create a pricing procedure with the name CMEPricingProcedure.
    
    Pricing procedures use preconfigured pricing policies. When you create a pricing procedure, the first version, suffixed with v1, is a blank and usable version of your pricing procedure. For more information, see [Configure Pricing Procedures](https://help.salesforce.com/s/articleView?id=sf.pricing_configure_your_pricing_procedure.htm&language=en_US).
    
    1. From the App Launcher, find and select **Pricing Procedures**.
    2. Click **New**.
    3. Specify the pricing procedure details.
    4. Save your changes.
8. Select a Pricing Recipe and Pricing Procedure for Your Org.
    1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Salesforce Pricing Setup**.
    2. In the Select a Pricing Recipe section, select the **CMEPricingRecipe** pricing recipe.
    3. In the Select a Pricing Procedure section, select the **CMEPricingProcedure** pricing procedure.
    4. To synchronize the pricing data, click **Sync**.
        
        To ensure that the latest pricing data is available in all the lookup tables consumed by Salesforce Pricing and its users, regularly sync your data.
9. Go back to the Pricing Procedure page and on the Details tab, in the Pricing Procedure Versions section, click the default Pricing Procedure Version: **CMEPricingProcedure V1**. You open the Pricing Procedure Builder as a new tab. Under Resource Manager, you must see the cart-related information populated from the context definition.
10. To the pricing procedure, add the Pricing Setting element, specify the details, and save and activate the pricing procedure. Use the Pricing Setting element to map commonly used variables in a pricing procedure to context tags. For more information, see [Pricing Setting](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_setting.htm&type=5&language=en_US).