---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b59ffd30ac8492beb1d42d6ad443de5130d4fd65bcdc3ed01df90de569ff4860
title: Implement Price Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/implement_price_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.implement_price_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0d1dea06276753f896dd2602bca2a3105081311c422cd8742a3437ba614b959
description: The price list entry defines the product price. Follow these steps to implement a Price List with standard Salesforce Pricing engine.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Implement Price Lists

The price list entry defines the product price. Follow these steps to implement a Price List with standard Salesforce Pricing engine.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Each product can have only one type of price list entry, either recurring or one-time, but not both, as Salesforce Pricing supports only one price type per product. In addition, the Salesforce Pricing integration for Communications, Media, and Energy and Utilities (CME) managed package doesn’t support Promotions and Discounts. Disable Promotions and Discounts features before you use Salesforce Pricing for CME.

The Refresh Platform Cache Job fails on price lists with 50,000+ entries due to the "Too many query rows: 50001" governor limit.

1. From the App Launcher, find and select **LookupTables**.
2. Click **New**.
3. From Lookup Table Type, select **Decision Table**.
4. Click **Next**.
5. Specify the decision table details.
    1. Name: CMEPriceListEntryDT.
    2. Source Object: Price List Entry (vlocity\_cmt\_\_PriceListEntry\_\_c).
    3. Usage Type: Pricing.
    4. Decision Table Type : Low Volume
6. Select these related objects.
    1. Pricing Element (vlocity\_cmt\_\_PriceListEntry\_\_c → vlocity\_cmt\_\_PricingElement\_\_c).
    2. Pricing Variable (vlocity\_cmt\_\_PriceListEntry\_\_c → vlocity\_cmt\_\_PricingElement\_\_c → vlocity\_cmt\_\_PricingVariable\_\_c).
7. Add related object fields.
    1. For vlocity\_cmt\_\_PricingElement\_\_c, specify Id as the Related Object Field and PricingElementId as the Field Alias.
    2. For vlocity\_cmt\_\_PricingVariable\_\_c, specify vlocity\_cmt\_\_Code\_\_c as the Related Object Field and PricingVariableCode as the Field Alias.
8. Specify the input and output variables.
    1. Specify PricingVariableCode and vlocity\_cmt\_\_PricingElementAmount\_\_c as the output variables.
    2. Specify vlocity\_cmt\_\_ProductId\_\_c and vlocity\_cmt\_\_PriceListId\_\_c as required input variables with operator as Equals.
9. Save and activate the **decision table**.
10. Add the decision table to the active pricing recipe.
    1. In Setup, find and select **Pricing Recipes**.
    2. Choose the recipe that you want to add to your lookup tables.
    3. On the Price Adjustment Matrix tab, click **Modify**.
    4. Select the **CMEPriceListEntryDT** lookup table
    5. Select Price Component Type as **Custom Discount**.
11. Add constant resources.
    
    For more information on constant resources, see [Prerequisites to Build Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_build_pricing_procedures.htm&type=5&language=en_US).
    
    1. From App Launcher, find and select **Pricing Procedures**.
    2. Open the **CMEPricingProcedure** in Pricing Procedure Builder.
    3. Click the default version of the CMEPricingProcedure V1 pricing procedure. If the default version is active, deactivate the pricing procedure before making any edits, or use the **Save As** option to create and edit a new version of the pricing procedure.
    4. On the Resource Manager panel, click **Add Resource**.
    5. Add a resource of type Constant named **AdjustmentTypeField,** with a data type of **Text** and a default value of **Override**.
    6. Add another resource of type Constant named **AdjustmentValueField**, with a data type of **Text** and a default value of **vlocity\_cmt\_\_PricingElementAmount\_\_c.**
12. Add the Price Adjustment Matrix pricing element.
    
    After the Pricing Setting element, add a pricing element of type Pricing Adjustment Matrix. For more information on Price Adjustment Matrix, see [Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_price_adjustment_matrix.htm&type=5&language=en_US).
    
    1. Click **Add elements** icon, and select the **Price Adjustment Matrix** element from the list.
    2. In the Lookup Table Details field, search for and select your Custom Price Adjustment Matrix.
    3. Map all your variables with the context tags.
        
        ![Implement price list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/Implement_Price_Lists.png)
13. Save and activate the **pricing procedure**.
14. Simulate the pricing procedure.
    1. Click **Simulate**, and verify the queried data.
    2. Fill in the input with the relevant fields, making sure to include actual SObject IDs with the available mappings where applicable.
    3. Click **Simulate** again, and then click **Activate**.
        
        The Waterfall View shows every step of the pricing calculation.