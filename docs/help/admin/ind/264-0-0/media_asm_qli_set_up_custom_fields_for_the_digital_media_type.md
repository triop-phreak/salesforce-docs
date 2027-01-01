---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 945c9879a01b5b89782860c223cc194280533428e8203358505817ef7f4346db
title: Set Up Custom Fields Using Quote Line Items for the Digital Media Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_qli_set_up_custom_fields_for_the_digital_media_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_qli_set_up_custom_fields_for_the_digital_media_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b021f2b2d6581233825919b8ef416222bcc31b62da459f0ef181156079315bfd
description: After adding new fields to the quote line item object, update Integration Procedures to add the custom columns to the media planning grid for digital placements.
products:
  - Media
release: "264"
---
# Set Up Custom Fields Using Quote Line Items for the Digital Media Type

After adding new fields to the quote line item object, update Integration Procedures to add the custom columns to the media planning grid for digital placements.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87751e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87751e53 ">To access Media Cloud advanced features</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87751e53 ">MediaCloudPlusRuntime</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87751e53 ">To create, read, update, and delete Flexcards</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87751e53 ">Omnistudio Admin</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**. Next, click **Quote Line Item**, and then select **Fields & Relationships**.
2. Create a field.
    
    The field type, details for the field, and field-level security settings are specific to your business needs. In this example, assume that we're creating a picklist field with the API name `CommonPicklist__c`.
3. From the App Launcher, find and select **OmniStudio FlexCards**.
4. Select the **sfiAdsDigitalGrid** Flexcard.
    
    If the Flexcard is Active, you can't edit it. First deactivate the Flexcard and then edit it.
5. Under Pagination Grid, select **sfiAdsDataGrid**.
6. To include a new column for the CommonPicklistOptions field, under Properties, edit the value of the asmColumns attribute.
    
    Here's an example of the edited field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note The fieldName for the picklist is the API Name without the appended "`__c`", and the label is the label or the name that you want to show in the grid header.
    
    The optionField value should be in the format `<fieldName>Options`.
    
    ```
    {
    "fieldName": "CommonPicklist", // API Name of the field without "__c"
    "label": "Custom Picklist", // Any label or name to show in grid header
    "Placeholder": "--",
    "searchable": false,
    "sortable": false,
    "type": "picklist",
    "editable": true,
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
7. Save your changes and activate the Flexcard.
8. From the App Launcher, find and select **OmniStudio Integration Procedures**.
9. Open **sfiAds/AddPlacement**, and make these changes.
    
    If the Integration Procedure is Active, you can't edit it. First deactivate the Integration Procedure and then edit it.
    
    1. Rename fetchPaginationData to fetchPaginationDataOld.
    2. Add a component fetchPaginationData after fetchPaginationDataOld, with these values:
        
        Remote Class. MediaAdSalesCustomFieldHandlerUM
        
        Remote Method. getCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional Input**.
        
        Under Additional Input, set paginationResponse as %fetchPaginationDataOld:result% and fieldstoFetch as <comma\_separated\_custom\_fields\_API\_Name>.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Enter the custom fields API Name without the appended "`__c`".
10. From OmniStudio Integration Procedures, open **sfiAds/GetMediaPlanPlacements**, and make these changes.
    
    If the Integration Procedure is Active, you can't edit it. First deactivate the Integration Procedure and then edit it.
    
    1. Rename **fetchPaginationData** to fetchPaginationDataOld.
    2. Add a component fetchPaginationData below fetchPaginationDataOld, with these values:
        
        **Remote Class:** MediaAdSalesCustomFieldHandlerUM
        
        **Remote Method**: getCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional Input**.
        
        Under Additional Input, set **paginationResponse** as %fetchPaginationDetailsOld:result% and **fieldsToFetch** as <comma\_separated\_custom\_fields\_API\_Name>.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Enter the custom fields API Name without the appended "`__c`".
11. From OmniStudio Integration Procedures, open **sfiAds/DigitalCloneLineItems**, and make these changes:
    
    If the Integration Procedure is Active, you can't edit it. First deactivate the Integration Procedure and then edit it.
    
    1. Click CloneLineItems and update thefields under Additional Input to include the comma-separated custom field API names. In this case, add the appended `__c`.
    2. Add the fetchPaginationData component before fetchPaginationDataOld, with these values:
        
        Remote Class: MediaAdSalesCustomFieldHandlerUM
        
        Remote Method: getCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional Input**.
        
        Under Additional Input, set paginationResponse to %fetchPaginationDataOld:result% and fieldToFetch as <comma\_separated\_custom\_fields\_API\_Name>.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Enter the custom fields API Name without the appended `__c`.
12. From the Omnistudio Integration Procedures, open **vplAds/UpdateConfigurePlacements**, and make these changes.
    
    If the Integration Procedure is Active, you can't edit it. First deactivate the Integration Procedure and then edit it.
    
    1. Add a Remote Action before fetchPaginationData with these details:
        
        Element Name: UpdateCustomColumn
        
        Remote Class: MediaAdSalesCustomFieldHandlerUM
        
        Remote Method: updateCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional Inputs**.
        
        Under Additional Inputs, set QuoteLineItemId to %ItemId%, fieldName as %updatedColumn%, and updatedValue as %updatedValue%.
    2. Rename fetchPaginationData to fetchPaginationDataOld.
    3. Add a remote action fetchPaginationData after fetchPaginationDataOld, with these values:
        
        Remote Class: MediaAdSalesCustomFieldHandlerUM
        
        Remote Method: getCustomFieldForMediaPlanPlacements
        
        Select **Send Only Additional Input**.
        
        Under Additional Input, set the value of paginationResponse to %fetchPaginationDataOld:result% and fieldsToFetch to <comma\_separated\_custom\_fields\_API\_Name>.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note Enter the custom fields API Name without the appended `__c`.
13. Add the custom column on the View Summary page.
    1. From the App Launcher, find and select **OmniStudio FlexCards**.
    2. Open **sfiAdsDigitalViewSummaryPagination**.
        
        If the Flexcard is Active, you can't edit it. First deactivate the Flexcard and then edit it.
    3. Click **sfiAdsDataGrid**.
    4. Under Properties, edit the value for the asmColumns attribute to include a new column for the CommonPicklistOptions field, with `editable` set to false.
        
        Here's an example of how the edited field looks.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note The fieldName for the picklist is the API Name without the appended `__c`, and the label is the label or the name that you want to show in the grid header.The optionField must be in the format `<fieldName>Options`.
        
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