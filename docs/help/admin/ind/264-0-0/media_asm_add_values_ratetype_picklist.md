---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 163bbff0810f09a634e2a34392b8e3105db4fe980144b36623004be33237b21f
title: Add Values to the RateType Picklist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_add_values_ratetype_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_add_values_ratetype_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00dfe4fff1ea488763ec801c9320a9d206d7703fd5daeb02bc22054847cacd80
description: Cost Per Week (CPW) and Cost Per Day (CPD) are date range based rate types introduced in the Winter '25 release. These rate types define how to calculate a placement cost depending on the date range selected for the placement. Date range based rate types are currently supported only for Digital placements. Before you can use these rate types for your digital placements, configure their picklist values.
products:
  - Media
release: "264"
---
# Add Values to the RateType Picklist

Cost Per Week (CPW) and Cost Per Day (CPD) are date range based rate types introduced in the Winter '25 release. These rate types define how to calculate a placement cost depending on the date range selected for the placement. Date range based rate types are currently supported only for Digital placements. Before you can use these rate types for your digital placements, configure their picklist values.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14046e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14046e53 ">To access Media Cloud advanced features</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14046e53 ">MediaCloudPlus Runtime</td>
          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Picklists**.
2. Select the picklist, go to Picklist Values, and create values for the date range based rate types.
3. Create an item for Cost Per Week (CPW) with these details.
    
    - Text Value: CPW
    - Label: CPW
    - Code: CPW
    - Abbreviation: CPW
    - Number Value: 7
    - Unit of Measure: Per Week
    - Active: Select this option.
    - Effective From: Specify the date.
4. Save your changes.
5. Create another item Cost Per Day (CPD) with these details:
    
    - Text Value: CPD
    - Label: CPD
    - Code: CPD
    - Abbreviation: CPD
    - Number Value: 1
    - Unit of Measure: Per Day
    - Active: Select this option.
    - Effective From: Select a date.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example

With Cost Per Week (CPW), the date range specified for the placements is divided into blocks of 7 days, as set by the number value. Consider a placement on the media grid, which is configured with the CPW rate type, and has a date range from September 1, 2024 to October 31, 2024. The number of requested units for this placement is calculated, and the number of requested units is automatically populated in the media planning grid. In this example, the number of requested units is 8, since there are 8 blocks of 7 days.

On the other hand, consider the same placement configured with the CPD rate type, with the same date range. Since the number value is 1, the number of requested units would be 62 days.