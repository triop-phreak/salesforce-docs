---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48e44f9709fb020846679fb1fc1bd6d275253d86745617faaff8d5200ea49b2e
title: Add a Custom Interface Implementation for Budget Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_add_a_custom_interface_implementation_for_budget_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_add_a_custom_interface_implementation_for_budget_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7348424ef7dc02027af1546ddd0a093e9286d91ee34ede081dbe77f7803a606f
description: In a line item, the budget is calculated by using the MediaBudgetBaseImpl Interface Implementation. You can add custom logic by creating an Apex class and setting it as the Implementation Interface for the MediaBudgetBaseImpl. Use this customization to tailor budget calculations to meet specific business requirements.
products:
  - Media
release: "264"
---
# Add a Custom Interface Implementation for Budget Calculation

In a line item, the budget is calculated by using the MediaBudgetBaseImpl Interface Implementation. You can add custom logic by creating an Apex class and setting it as the Implementation Interface for the MediaBudgetBaseImpl. Use this customization to tailor budget calculations to meet specific business requirements.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

1. From your Advertising Sales Management org, go to Settings, and click **Developer Console**.
2. Create an archiver Apex class and run this code:
    
    ```
    public class <Apex_class_name> implements VlocityOpenInterface{
    
    private static final String ERROR_STATUS = 'Error';
    private static final String ERROR_UNITPRICE = 'Unit price cannot be null or zero.';
    private static final String ERROR_UNITQTY = 'Units per Quantity cannot be null or zero.';
    
    public Boolean invokeMethod(String methodName, Map<String,Object> input, Map<String,Object> output, Map<String,Object> options){
    try{
    Double budget = (Double)input.get('Budget');
    Double unitPrice = (Double)input.get('unitPrice');
    if(unitPrice == 0.0){
    output.put('message', ERROR_UNITPRICE);
    output.put('status',ERROR_STATUS);
    return true;
    }
    Double unitPerQty = (Double)input.get('UnitsPerQuantity');
    if(unitPerQty == 0.0){
    output.put('message', ERROR_UNITQTY);
    output.put('status',ERROR_STATUS);
    return true;
    }
    
    // Write custom business logic for calculating requested units
    catch (Exception ex){
    Logger.debug('exception :' +ex.getMessage() + ' At Line# :' +ex.getLineNumber());
    Logger.debug('exception Line#:' +ex.getLineNumber());
    
    output.put('message',ex.getMessage());
    output.put('status',ERROR_STATUS);
    }
    return false;
    
    }
    }
    ```
3. From the App Launcher, find and select **Interface Implementations**.
4. Click **MediaBudgetBasedImpl**.
5. On the Related tab next to Interface Implementation Detail, click **New**.
6. In Available Implementation, enter the name of the Apex class.
7. Make sure that Active is selected.
8. Save your changes.