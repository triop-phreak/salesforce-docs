---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59e2814a245876dfceb0094c57fc3afb6f160cc5284d1c4588f7c88110c20e53
title: Create the DateRangeBasedRateTypes Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_daterangebasedratetypes_customsetting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_daterangebasedratetypes_customsetting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a03a6608d012d1bafcb34b45679b32777368c3311a31a3aedbc3a74fd04c3d36
description: Advertising Sales Management provides out-of-the-box rate types that you can configure with your products. You can now create your own rate types based on date ranges (such as Cost per Week or Cost per Day), in your Advertising Sales Management org.
products:
  - Media
release: "264"
---
# Create the DateRangeBasedRateTypes Custom Setting

Advertising Sales Management provides out-of-the-box rate types that you can configure with your products. You can now create your own rate types based on date ranges (such as Cost per Week or Cost per Day), in your Advertising Sales Management org.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60782e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60782e53 ">To access Media Cloud advanced features</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60782e53 ">MediaCloudPlus Runtime</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to Media Configuration.
3. Create a new custom setting with this information:
    
    Name: DateRangeBasedRateTypes
    
    Text Value: CPW,CPD
    
    Setup Value: Select this option.
4. Save the custom setting.