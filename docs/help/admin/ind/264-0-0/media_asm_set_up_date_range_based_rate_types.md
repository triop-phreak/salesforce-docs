---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c67362513cb09f1b6b020c6603c1c393ca151cad96cb88daba84c7891408a0b7
title: Set Up Date Range Based Rate Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_set_up_date_range_based_rate_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_date_range_based_rate_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 393070b844800b37e59e64e451f8faed8e47c7643205d36d78624c9b1de9415a
description: Create the required picklists, add picklist values, and update object types to support the addition of rate types based on date ranges (such as Cost per Week or Cost per Day). You need to perform these steps only one time in your Advertising Sales Management org. If you’ve already performed any of these steps in your org, you can skip that particular step and proceed to the next step.
products:
  - Media
release: "264"
---
# Set Up Date Range Based Rate Types

Create the required picklists, add picklist values, and update object types to support the addition of rate types based on date ranges (such as Cost per Week or Cost per Day). You need to perform these steps only one time in your Advertising Sales Management org. If you’ve already performed any of these steps in your org, you can skip that particular step and proceed to the next step.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

- **[Create the DateRangeBasedRateTypes Custom Setting](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_daterangebasedratetypes_customsetting.htm&release=264.0.0&type=5)**  
    Advertising Sales Management provides out-of-the-box rate types that you can configure with your products. You can now create your own rate types based on date ranges (such as Cost per Week or Cost per Day), in your Advertising Sales Management org.
- **[Create the RateType Picklist](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_the_ratetype_picklist.htm&release=264.0.0&type=5)**  
    The RateType picklist defines the values that you can select for ad placements. Create a picklist for each media type: Digital, Radio, Print, and TV.
- **[Add Values to the RateType Picklist](https://help.salesforce.com/s/articleView?id=ind.media_asm_add_values_ratetype_picklist.htm&release=264.0.0&type=5)**  
    Cost Per Week (CPW) and Cost Per Day (CPD) are date range based rate types introduced in the Winter '25 release. These rate types define how to calculate a placement cost depending on the date range selected for the placement. Date range based rate types are currently supported only for Digital placements. Before you can use these rate types for your digital placements, configure their picklist values.
- **[Update Product Attributes](https://help.salesforce.com/s/articleView?id=ind.media_asm_update_product_attributes.htm&release=264.0.0&type=5)**  
    Associate the product with a price list, and create a price list for the One Time Cost and One Time Cost Total fields.
- **[Set Up One Time Cost and One Time Charge](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_one_time_cost.htm&release=264.0.0&type=5)**  
    The One Time Cost and One Time Charge columns on the media planning grid are configured through the Vlocity Product Console.
- **[Run EPC Jobs](https://help.salesforce.com/s/articleView?id=ind.media_asm_daterangebasedratetypes_run_epc_jobs.htm&release=264.0.0&type=5)**  
    Before your pricing updates apply in the org, you must run the Product Hierarchy Maintenance and Clear Managed Platform Cache EPC jobs in your Advertising Sales Management org.