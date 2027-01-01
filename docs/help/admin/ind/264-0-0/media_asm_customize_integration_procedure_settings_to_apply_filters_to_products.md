---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ceab495925710b271e38c96d124033d3758c660d6582a825f8d0a4341d289126
title: Customize Integration Procedure Settings to Apply Filters to Products (Recommended)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_customize_integration_procedure_settings_to_apply_filters_to_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_customize_integration_procedure_settings_to_apply_filters_to_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aa82a30a19831daabab2b224e56a6f272097186b0ea1b9ad6167efea0f6e21e
description: To apply filters to the list of product coming from the Vlocity Integration Procedure (VIP), add custom settings in the VIP for the Digital, TV, and Print media types.
products:
  - Media
release: "264"
---
# Customize Integration Procedure Settings to Apply Filters to Products (Recommended)

To apply filters to the list of product coming from the Vlocity Integration Procedure (VIP), add custom settings in the VIP for the Digital, TV, and Print media types.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS AND USER PERMISSIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards | Omnistudio Admin |

1. [Create an Apex Class](https://help.salesforce.com/s/articleView?id=platform.ls_create_apex_class_for_apex_action.htm&type=5&language=en_US).
2. To implement the logic for filtering products, use this format:
    
    ```
    public class <Name_of_Apex_Class>  implements devopsimpkg19.VlocityOpenInterface, Callable
    {
    public Boolean call(String action, Map<String, Object> args)
    {
    Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
    Map<String, Object> outputMap = (Map<String, Object>) args.get('output');
    Map<String, Object> options = (Map<String, Object>) args.get('options');
    
    List<Object> filteredProducts = new List<Object>();
    // //////////////////////////////////////////////////
    // Implement the business logic here
    // let's say the list of products are stored in
    // variable `filteredProducts`
    //
    // MAKE SURE THE OUTPUT INCLUDES
    // "records": []
    // //////////////////////////////////////////////////
    
    outputMap.put('records', filteredProducts);
    return true;
    }
    }
    ```
3. Save your changes.
4. From the App Launcher, find and select **Omnistudio Integration Procedures**.
5. To add a remote action and update the execution conditional formula for these media types, click the active integration procedure:
    
     
    | Media Types | Integration Procedure |
    | --- | --- |
    | Digital | vplAds-GetCartProducts |
    | TV | sfiAds-ExtractLinearProducts |
    | Radio | sfiAds-ExtractRadioProducts |
    | Print | sfiAds-ExtractPrintProducts |
6. After GetCachedProducts element, add a Remote Action with these details:
    
    - For element name, enter FilterCachedProducts.
    - For remote class, enter <Name\_of\_the\_Apex\_Class>.
    - For remote method, enter filterCachedProducts.
    - Select **Send only Additional Input**.
    - For Additional Input, enter Product: %GetCachedProducts%.
7. Click **SuccessCachedResponse** .
8. In Execution Conditional Formula, replace GetCachedProducts to FilterCachedProducts.