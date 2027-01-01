---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b69d5f4c0477fb6f5416bb164c6dcc7b27ba62554cac659b9c63b7255835ef2
title: Set Up Custom Fields For the Digital Media Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_attr_set_up_custom_fields_for_the_digital_media_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_attr_set_up_custom_fields_for_the_digital_media_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79b7ea0c5d8189c8ef45a468aa3916aef479c7b94d455bd046fe31136de64e95
description: If you use product attributes to set up custom columns on the digital media planning grid, update the sfiAdsDigitalGrid Flexcard to include custom fields.
products:
  - Media
release: "264"
---
# Set Up Custom Fields For the Digital Media Type

If you use product attributes to set up custom columns on the digital media planning grid, update the sfiAdsDigitalGrid Flexcard to include custom fields.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109107e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109107e53 ">To access Media Cloud advanced features</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109107e53 ">MediaCloudPlusRuntime</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109107e53 ">To create, read, update, and delete Flexcard</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109107e53 ">OmniStudio Admin</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniStudio FlexCards.**
2. Select **sfiAdsDigitalGrid**.
    
    If the Flexcard is Active, you can't edit it. First deactivate the Flexcard and then edit it.
3. Under Pagination Grid, select **sfiAdsDataGrid**.
4. Under Properties, edit the value for the **asmColumns** attribute to include the custom column. Ensure that you set **columnType** to **attribute**.
    
    In this example, consider the custom picklist `CommonPicklist__c`. Here's an example of the edited **asmColumns** field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note The value of **fieldName** for the picklist is the API Name without the appended `__c`, and **label** is the label or the name that you want to show in the grid header. The value of **optionField** must be in the format `<fieldName>Options`.
    
    ```
    {
    "fieldName": "CommonPicklist",
    "label": "Custom Picklist",
    "Placeholder": "--",
    "searchable": false,
    "sortable": false,
    "type": "picklist",
    "editable": true,
    "displayEditIcon": "showCommonPicklistFlag",
    "visible": true,
    "userSelectable": true,
    "optionField": "CommonPicklistOptions",
    "textAlign": "left",
    "columnWidth": "7.8%",
    "hasCellError": "hasCommonPicklistError",
    "hasSpinner": "true",
    "disableIfTrue": "isWrapper",
    "columnType":"attribute"
    }
    ```
    
    For the Budget attribute, ensure that you add this key value pair: `"dependantFields":"RequestedUnits"`.