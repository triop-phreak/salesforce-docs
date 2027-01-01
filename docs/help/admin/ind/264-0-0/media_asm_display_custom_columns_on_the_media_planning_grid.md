---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e16ebe40db2a75ec2fce1dfe3d2619466beebbf4b34563fa112675a1812dafe3
title: Display Custom Columns on the Media Planning Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_display_custom_columns_on_the_media_planning_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_display_custom_columns_on_the_media_planning_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc30c2c17ff74732b3a6e7eab8b51eae8cabecb114502c358670c7674b4fd43d
description: Update the media planning grid to display columns derived from custom fields in your object record.
products:
  - Media
release: "264"
---
# Display Custom Columns on the Media Planning Grid

Update the media planning grid to display columns derived from custom fields in your object record.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS AND USER PERMISSIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards: | Omnistudio Admin |

If your object record has a custom field, you can display that custom field as a separate column in the media planning grid. To update the media planning grid. To update the media planning grid for a particular media type, you must update the corresponding Flexcard. Here are the Flexcards for the different media types.

 
| Media Type | Flexcard Name |
| --- | --- |
| Digital | sfiAdsDigitalGrid |
| TV | sfiAdsTVGrid |
| Print | sfiAdsPrintGrid |
| Radio | sfiAdsRadioParent |

To display your custom columns on the media planning grid, follow these instructions:

- **[Update the FlexCard with the Custom Column JSON](https://help.salesforce.com/s/articleView?id=ind.media_asm_display_custom_columns_on_the_media_planning_grid.htm&release=264.0.0&type=5)**  
    Update the appropriate FlexCard to include the JSON for the column you want displayed in the media planning grid.
- **[Update and Save Custom Fields on the Planning Grid](https://help.salesforce.com/s/articleView?id=ind.media_asm_display_custom_columns_on_the_media_planning_grid.htm&release=264.0.0&type=5)**  
    This task must be performed for only the Digital media type. For TV, Print, and Radio media types, this task is performed automatically.
- **[Configure Decimal Precision for Currency Type](https://help.salesforce.com/s/articleView?id=ind.media_asm_display_custom_columns_on_the_media_planning_grid.htm&release=264.0.0&type=5)**  
    In a line item, when you add a value for the currency type with a decimal value, you can add a value up to two decimal places. Use the step attribute to add a value with more than two decimal places. This attribute specifies the number of decimal places. You can add the step attribute for currency type in the column configuration.
- **[Transform the Pagination Response to Fetch Custom Field Values](https://help.salesforce.com/s/articleView?id=ind.media_asm_display_custom_columns_on_the_media_planning_grid.htm&release=264.0.0&type=5)**  
    An extension service invokes the pagination service, and transforms the pagination service response, and includes the saved data. The extension service response is then returned to the media planning grid, and the data is displayed in the column on the grid.
- **[Add Custom Radio Columns to the Summary Page](https://help.salesforce.com/s/articleView?id=ind.media_asm_display_custom_columns_on_the_media_planning_grid.htm&release=264.0.0&type=5)**  
    To add custom columns for the Radio media type to the Summary page and set Radio as the default tab, use the sfiAdsRadioViewSummaryPagination Flexcard.

## Update the FlexCard with the Custom Column JSON

Update the appropriate FlexCard to include the JSON for the column you want displayed in the media planning grid.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

In this example, we assume a standard hierarchy of Radio Stations, Classifications, and DayPart (or Slots). We also assume that Radio Stations are set up using Media Channel, with Ad Products under the Media Channel representing Classifications, and Ad Space Specification representing Slots. You can have multiple Ad Space Specifications for a single Media Channel.

To add a column in the radio planning grid, to display the DayPart picklist for the Radio Station, navigate to the sfiAdsRadioParentGrid FlexCard. Under sfiAdsRadioPaginationHandler, under the calendarColumns property, insert the following JSON.

```
{"fieldName":"Daypart","label":"Daypart","Placeholder":"—","searchable":false,"sortable":true,"type":"picklist","editable":true,"displayEditIcon":"editDaypartTypeFlag","visible":true,"userSelectable":true,"optionField":"DaypartPicklistOptions","hasSpinner":"true","textAlign":"left","columnWidth":"6%"}
```

Preview and Save the Flexcard. The Radio planning grid now displays the column.

### See Also

[Activate FlexCards Post Migration](https://help.salesforce.com/s/articleView?language=en_US&id=ind.media_asm_deploy_flexcards_post_migration.htm)

## Update and Save Custom Fields on the Planning Grid

This task must be performed for only the Digital media type. For TV, Print, and Radio media types, this task is performed automatically.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

For example, assume the custom Lightning Web Component sfiAdsCustomFieldHandler with the following setup.

 
| Field | Value |
| --- | --- |
| Element Name | updateField |
| Remote Class | MediaAdSalesCustomFieldHandlerUM |
| Remote Method | updateCustomFieldForMediaPlanPlacements |

This Lightning Web Component invokes a method to update the custom field on the specified object. After the field is updated, an extension service invokes the pagination service, and transforms the pagination response, and fetches the picklist options in the grid.

## Configure Decimal Precision for Currency Type

In a line item, when you add a value for the currency type with a decimal value, you can add a value up to two decimal places. Use the step attribute to add a value with more than two decimal places. This attribute specifies the number of decimal places. You can add the step attribute for currency type in the column configuration.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **Omnistudio Flexcards**.
2. Select the Flexcard corresponding to the media type that you’re configuring:
    
     
    | Media Type | Flexcard Name |
    | --- | --- |
    | Digital | sfiAdsDigitalGrid |
    | Television | sfiAdsTVGrid |
    | Print | sfiAdsPrintGrid |
    | Radio | sfiAdsRadioParentGrid |
3. To create a version of the Flexcard, click **New Version**.
4. Click **SfiAdsDataGrid** from the media type grid.
5. On the Setup tab, under Session Variables, add a step attribute to the columns attribute value.
    
    In the columns attribute value, for which you want to define the decimal precision, find the field that is currency type and is editable. Add the step attribute with values such as 0.1 for one decimal value, 0.01 for two decimal values, and 0.001 for three decimal values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note If you don't manually add the step attribute, the default is 0.01.
    
    For example,
    
    ```
    {"fieldName":"myCurrencyField","label":"My currency field","Placeholder":"—","searchable":false,"sortable":false,"type":"currency","editable":true,"step":"0.001","visible":true,"userSelectable":true,"cellClass":"ads totalCell","textAlign":"right","columnWidth":"1%"}
    ```
6. Activate the Flexcard.
    
    If the value of the step attribute is 0.01 and you try to update the currency field to a value with three decimal places, such as 10.123, a "Step mismatch error" appears. To accept the three decimal places, the value of the step attribute must be 0.001.

## Transform the Pagination Response to Fetch Custom Field Values

An extension service invokes the pagination service, and transforms the pagination service response, and includes the saved data. The extension service response is then returned to the media planning grid, and the data is displayed in the column on the grid.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

You must include an additional step in the Integration Procedure for the extension service. This screenshot shows an Integration Procedure set up to include an additional step, customFieldAction, for the extension service.

![Screenshot showing an additional step in an Integration Procedure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/resources/images/salesforceindustries_mediacloud_sampleintegrationprocedure.png)

There are two Additional Input steps:

- paginationResponse. The response from the pagination service.
- fieldToFetch. The field names of the custom fields. This field accepts comma-separated values.

After the extension service return the response, the response then has to be mapped to the ResponseAction step, so that the Lightning Web Component invoking the Integration Procedure maps the columns to the grid. This screenshot shows the ResponseAction step, which has been set up to accept the response from the extension service.

![Screenshot showing an additional ResponseAction step in the Integration Procedure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/resources/images/salesforceindustries_mediacloud_sampleresponseaction.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note The response from the extension service must be similar to the pagination service response, so that the grid can parse the fields from the response and map it to columns on the grid.

The Integration Procedures vary based on the operation to be carried out. For example, in the case of the Radio media type example, modify these Integration Procedures.

- Add. sfiAdsRadioAddPlacement
- Update. sfiAdsUpdateRadioLineItems
- Clone. sfiAdsRadioClonePlacement
- Configure flow. sfiAdsGetMediaPlanPlacements

Apply these modifications should be applied consistently across all Integration Procedures where the pagination service is invoked to ensure that the grid consistently displays data for these custom fields.

Additionally, under the sfiAdsUpdateRadioLineItems Integration Procedure, you must add a step (UpdateDaypart, in this example) that updates the fields for the selected Ad Space Specification through the newly added custom column. This screenshot shows how the UpdateDaypart has been set up.

![Screenshot showing the UpdateDaypart step in the Integration Procedure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/resources/images/salesforceindustries_mediacloud_sampleupdatedaypart.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note This task must be performed for only the Digital media type. For TV, Print, and Radio media types, this task is performed automatically.

The media planning grid now shows all the values listed under the custom column.

As an example, consider the custom Lightning Web Component sfiAdsCustomFieldHandler with the following setup.

 
| Field | Value |
| --- | --- |
| Element Name | updateField |
| Remote Class | MediaAdSalesCustomFieldHandlerUM |
| Remote Method | updateCustomFieldForMediaPlanPlacements |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

The apex class used for this example is [MediaAdSalesCustomFieldHandlerUM](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000tOg2/3PWfKrupAT9DxlTtg8wTfICEWoRV6.TCTDWNEZ.chnM). For the unit tests, see [MediaCustomFieldExtensionClass](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000vmKr/UHkWcZcvDxKAZAOi5EMZ8RTVGtWyhIdWMsMqIomSYSg).

This Lightning Web Component invokes a method to update the custom field on the specified object. After the field is updated, an extension service invokes the pagination service, and transforms the pagination response, and fetches the picklist options in the grid.

## Add Custom Radio Columns to the Summary Page

To add custom columns for the Radio media type to the Summary page and set Radio as the default tab, use the sfiAdsRadioViewSummaryPagination Flexcard.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards: | Omnistudio Admin |

1. From the App Launcher, find and select **Omnistudio Flexcards**.
2. Click the **sfiAdsRadioViewSummaryPagination** Flexcard, and go to **sfiAdsDataGrid**.
3. In the Properties section, add columns.
4. Enter the details for the new column. To make the column non-editable, set editable to **false**.
5. To make Radio the default tab in the sfiAdsRadioViewSummaryPagination Flexcard, click **sfiAdsSummaryPaginationHandler**.
6. In the Properties section, find the attributes and set the defaultMediaType to **true**.
7. Remove the defaultMediaType attribute from sfiAdsDigitalViewSummaryPagination Flexcard.