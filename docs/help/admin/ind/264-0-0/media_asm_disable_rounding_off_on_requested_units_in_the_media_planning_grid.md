---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55b4a8867099795c7530978e8667aedf8dc74ff2ed878e6d5a32231d29cbaf8a
title: Disable Rounding Off on Requested Units in the Media Planning Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_disable_rounding_off_on_requested_units_in_the_media_planning_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_disable_rounding_off_on_requested_units_in_the_media_planning_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48251e6259799e26d945163d2651e25538b423454bac1232d5fc3f9658f75741
description: By default, Advertising Sales Management rounds off the number of requested ad units to the nearest factor of the specified unit of measure. Use the AdSalesCpqPricingVariableCalcHook and AdSalesPricingVariableCalc interface implementations to stop rounding off the requested ad units in the media planning grid.
products:
  - Media
release: "264"
---
# Disable Rounding Off on Requested Units in the Media Planning Grid

By default, Advertising Sales Management rounds off the number of requested ad units to the nearest factor of the specified unit of measure. Use the AdSalesCpqPricingVariableCalcHook and AdSalesPricingVariableCalc interface implementations to stop rounding off the requested ad units in the media planning grid.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

For example, if the unit of measure is set to a custom pricing model, then the number of requested units is rounded off to the nearest 1,000. The price of the media plan is calculated based on the rounded-off value.

To change this behavior on your media planning grid, activate the AdSalesCpqPricingVariableCalcHook and AdSalesPricingVariableCalc interface implementations. You can activate these interface implementations for custom pricing models for digital media. Linear, print, and radio media aren’t supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note After you enable the AdSalesCpqPricingVariableCalcHook and AdSalesPricingVariableCalc interface implementations, you can’t deactivate them.

1. From the App Launcher, find and select **Interface Implementations**.
2. Select **CpqPricingVariableCalcHook** from the list of interface implementations.
3. On the Related tab, click **AdSalesCpqPricingVariableCalcHook**.
    
    The Interface Implementation Details page opens.
4. Make sure that Active is selected.
5. Save your changes.
6. Return to the Interface Implementations page.
7. Select **PricingVariableCalc** from the list of interface implementations.
8. On the Related tab, click **AdSalesPricingVariableCalc**.
    
    The Interface Implementation Details page opens.
9. Make sure that Active is selected.
10. Save your changes.
11. Run the Generate Compile Data EPC job.
    
    See [Generate Compile Data](https://help.salesforce.com/s/articleView?id=ind.comms_epc_generate_compile_data.htm&language=en_US&type=5).

The number that you enter in the Requested Units field on the media planning grid isn't rounded off.