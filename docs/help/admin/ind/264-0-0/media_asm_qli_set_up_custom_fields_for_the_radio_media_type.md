---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e57d3d45192b4ea31cb12bed0f700fdb366e08bd598ef8e015b4c9286510e73
title: Set Up Custom Fields for the Radio Media Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_qli_set_up_custom_fields_for_the_radio_media_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_qli_set_up_custom_fields_for_the_radio_media_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29ad0720dd45016430e07a6bf069fa5cb2a10ea9536a3a3247ac94deb14d3790
description: After adding custom fields to the quote line item object, update Integration Procedures to show custom columns on the media planning grid for radio placements.
products:
  - Media
release: "264"
---
# Set Up Custom Fields for the Radio Media Type

After adding custom fields to the quote line item object, update Integration Procedures to show custom columns on the media planning grid for radio placements.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17071e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17071e53 ">To access Media Cloud advanced features</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17071e53 ">MediaCloudPlusRuntime</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17071e53 ">To create, read, update, and delete Flexcards</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17071e53 ">Omnistudio Admin</td>
          </tr>
        </tbody>
      </table>

1. In **Setup**, find and select the **Object Manager**.
2. In the Quick Find box, enter Quote Line Item and select it.
3. Under **Fields & Relationships**, create a field.
    
    The field type, details for the field, and field-level security are specific to your business needs. In this example, assume that we're creating a picklist field with the API Name `CommonPicklist__c`.
4. From the App Launcher, find and select **OmniStudio Flexcards**.
5. Select **sfiAdsRadioParentGrid**.
    
    If the Flexcard is Active, you can't edit it. First deactivate the Flexcard and then edit it.
6. Select **sfiAdsRadioPaginationHandler**.
7. To include a new column for the CommonPicklistOptions field, under Properties, edit the value for the **calendarColumns** attribute.
    
    Here's an example of the edited field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note The fieldName for the picklist is the API Name without the appended `__c`, and the label is the label or the name that you want to show in the grid header.
    
    The value of optionField must be in the format `<fieldName>Options`.
    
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
    "disableIfTrue": "isWrapper"
    }
    ```
8. Select the sfiAdsDataGrid component in the Flexcard.
9. To include a new column for the CommonPicklistOptions field, under Properties, edit the value for the **asmColumns** attribute .
10. Save your changes and activate the Flexcard.
11. From the App Launcher, find and select **OmniStudio Integration Procedures**.
12. Open **sfiAds/RadioAddPlacement**.
    
    If the Integration Procedure is Active, you can't edit it. First deactivate the Integration Procedure and then edit it.
    
    1. Rename **fetchPaginationData** to fetchPaginationDataOld.
    2. Add a component fetchPaginationData before fetchPaginationDataOld with these values:
        
        **Remote Class**: MediaAdSalesCustomFieldHandlerUM
        
        **Remote Method**: getCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional Input**.
        
        Under Additional Input, set **paginationResponse** to `%fetchPaginationDataOld:result%` and **fieldToFetch** to `<comma_separated_custom_fields_API_Name>`.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Enter the custom field API Name without the appended `__c`.
13. From OmniStudio Integration Procedures, open **sfiAds/UpdateRadioLineItems**.
    1. Add a remote action before fetchPaginationData with these details:
        
        **Element Name**: UpdateCustomClass
        
        **Remote Class**: MediaAdSalesCustomFieldHandlerUM
        
        **Remote Method**: updateCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional Input**.
        
        Under Additional Input, set **QuoteLineItemId** as `%quoteLineItemId%`, **fieldName** as `%eventSource%`, and **updatedValue** to `%newValue%`.
    2. Rename fetchPaginationData to fetchPaginationDataOld.
    3. Add a component fetchPaginationData before fetchPaginationDataOld with these values:
        
        **Remote Class**: MediaAdSalesCustomFieldHandlerUM
        
        **Remote Method**: getCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional inputs**.
        
        Under Additional Input, set **paginationResponse** as `%fetchPaginationDataOld:result%` and **fieldToFetch** as `<comma_separated_custom_fields_API_Name>`.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Enter the custom field API Name without the appended `__c`.
14. From OmniStudio Integration Procedures, open **sfiAds/RadioCloneLineItems**.
    
    If the Integration Procedure is Active, you can't edit it. First deactivate the Integration Procedure and then edit it.
    
    1. Select **CloneLineItems**, and update **fields** under Additional Input to include the comma-separated custom field API Names. in this case, add the appended `__c`.
    2. Rename fetchPaginationData to fetchPaginationDataOld.
    3. Add a remote action fetchPaginationData after fetchPaginationDataOld with these values:
        
        **Remote Class**: MediaAdSalesCustomFieldHandlerUM
        
        **Remote Method**: getCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional Input**.
        
        Under Additional Input, set **paginationResponse** as `%fetchPaginationDataOld:result%` and **fieldsToFetch** as `<comma_separated_custom_fields_API_name>`.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Enter the custom field API Name without the appended `__c`.
15. From OmniStudio Integration Procedures, open **sfiAds/GetMediaPlanPlacements**.
    
    If the Integration Procedure is Active, you can't edit it. First deactivate the Integration Procedure and then edit it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note This step is common for setting up custom columns for digital and radio media placements. If you've already updated the sfiAds/GetMediaPlanPlacements Integration Procedure as part of [setting up custom columns for the digital media placement grid](https://help.salesforce.com/s/articleView?id=ind.media_asm_qli_set_up_custom_fields_for_the_digital_media_type.htm&release=264.0.0&type=5 "After adding new fields to the quote line item object, update Integration Procedures to add the custom columns to the media planning grid for digital placements."), you don't need to update it again.
    
    1. Rename fetchPaginationData to fetchPaginationDataOld.
    2. Add a component fetchPaginationData before fetchPaginationDataOld with these values:
        
        **Remote Class**: MediaAdSalesCustomFieldHandler UM
        
        **Remote Method**: getCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional Input**.
        
        Under Additional Input, set **paginationResponse** as `%fetchPaginationDataOld:result%` and **fieldToFetch** as `<comma_separate_custom_field_API_Name>`.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Enter the custom field API Name without the appended `__c`.
16. Add the custom column on the View Summary page.
    1. From the App Launcher, find and select **OmniStudio FlexCards**.
    2. Open **sfiAdsRadioViewSummaryPagination**.
        
        If the Flexcard is Active, you can't edit it. First deactivate the Flexcard and then edit it.
    3. Click **sfiAdsDataGrid**.
    4. Under Properties, edit the value for the **asmColumns** attribute to include a new column for the CommonPicklistOptions field, with `editable` set to `false`.
        
        Here's an example of the edited field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note The **fieldName** for the picklist is the API Name without the appended `__c`, and **label** is the label or name you want displayed in the grid header. The value of **optionField** should be in the format `<fieldName>Options`.
        
        ```
        {
        "fieldName": "CommonPicklist", // API Name of the field without "__c"
        "label": "Custom Picklist", // Any label or name to show in grid header
        "Placeholder": "--",
        "searchable": false,
        "sortable": false,
        "type": "picklist",
        "editable": false,
        "displayEditIcon": "showCommonPicklistFlag",
        "visible": true,
        "userSelectable": true,
        "optionField": "CommonPicklistOptions", // For picklist field; It should be in the format "<fieldName>Options"
        "textAlign": "left",
        "columnWidth": "7.8%",
        "hasCellError": "hasCommonPicklistError",
        "hasSpinner": "true",
        "disableIfTrue": "isWrapper"
        }
        ```
    5. Save your changes and activate the Flexcard.