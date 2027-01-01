---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f128460e8866985aef638dd718750eea2b7eefa5e2e0f5f0c8018fbe23885ba3
title: Configure the Attributes on the Media Placement Grid With Pagination Enabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_configure_the_media_placement_grid_with_pagination_enabled.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_the_media_placement_grid_with_pagination_enabled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81c49aa78ca80521dff4c831c810c23dbb73634a499dba692a1877f522f988f3
description: Update media placement grid attributes to meet your business requirements. The media grid attributes control how the grid appears and behaves for your users.
products:
  - Media
release: "264"
---
# Configure the Attributes on the Media Placement Grid With Pagination Enabled

Update media placement grid attributes to meet your business requirements. The media grid attributes control how the grid appears and behaves for your users.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you begin, in the Vlocity Product Console, set the Attribute Metadata hidden value to true for all attributes that should not be displayed in the media placement grid.

In Spring '24 or later, and with the pagination feature enabled, you're no longer required to update the vplAds\_GetCardDetails Integration Procedure to configure attributes on the media planning grid. Instead, enter the attributes as comma separated values in the <mediaType>AttributesOnGrid custom settings, where the value of <mediaType> can be Digital, TV, Radio, or Print.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If you're on an earlier release than Spring '24, see [Add Attributes to the Grid on the Configure & Add Media Placements Screen](https://help.salesforce.com/s/articleView?id=ind.media_asm_add_attributes_to_the_grid.htm&release=264.0.0&type=5 "In Advertising Sales Management , you can add attributes to the grid on the Configure & Add Media Placements screen of the Create or Modify Media Plan workflows.").

To create the <mediaType>AttributesOnGrid custom setting, complete the following steps:

1. In your Advertising Sales Management org, go to **Settings** and then click **Setup**.
2. In Quick Find, search for and select **Custom Settings**.
3. Click **Manage** associated with Media Configuration.
4. Click **New**.
5. Enter the name for the custom setting according to the format <mediaType>AttributesOnGrid, where the value of <mediaType> is Digital, TV, Radio, or Print.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note You must create a custom setting for each media type.
6. Enter the attributes for the media placement grid as comma separated values in the Text Value field, and then click **Save**.
    
    For example, to add attribute codes from the Product console, enter Attr-01,Attr-02,Attr-03,Attr-04,AD-TAR-GEO in the Text Value field.
7. Use the App Launcher to navigate to **OmniStudio FlexCards**.
8. Search for and click the latest version of the sfiAdsDigitalGrid FlexCard, and click **sfiAdsDataGrid** in the FlexCard.
9. Update sfiAdsDigitalGrid to include the appropriate JSON for the attribute to be added to the grid.
    
    The JSON should be added in the order in which it is to be displayed in the grid.
    
    For picklist attributes, enter the following JSON:
    
    ```
    {"fieldName":"Edition","label":"Edition","Placeholder":"—","searchable":false,"sortable":true,"type":"picklist","editable":true,"displayEditIcon":"editEditionTypeFlag","visible":true,"userSelectable":true,"optionField":"EditionOptions","hasSpinner":"true","textAlign":"left","columnWidth":"6%","columnType":"attribute"}
    ```
    
    fieldName is the attributeCode, and type is the data type of the attribute.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Ensure that you add "columnType":"attribute" in the column configuration. This determines whether the column is a product attribute when the field value is updated.
    
    For multiselect picklist, enter the following JSON:
    
    ```
    {"fieldName":"AttrCode","label":"MultiSelectPicklistAttrLabel","Placeholder":"—","searchable":false,"sortable":true,"type":"multiselect","editable":true,"displayEditIcon":"editAttrCodeTypeFlag","visible":true,"userSelectable":true,"optionField":"AttrCodeOptions","postFix":"additionalAttrCodeMultiSelectCount","postFixClass":"ads-grid-additionalMultiSelect","textAlign":"left","columnWidth":"10%","multiSelectSelections":"AttrCodeMultiSelectSelections","hasSpinner":"true","disableIfTrue":"isWrapper","columnType":"attribute"}
    ```
    
    For datatype, including number, text, currency, percentage, and checkbox, enter the following JSON:
    
    ```
    {"fieldName":"AttrCode","label":"Column label","Placeholder":"—","searchable":false,"sortable":true,"type":"fieldType","editable":true,"displayEditIcon":"editAttrCodeTypeFlag","visible":true,"userSelectable":true,"textAlign":"left","hasSpinner":"true","columnWidth":"6%","columnType":"attribute"}
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Supported values for fieldType include picklist, multiselect, number, text, currency, percentage, and checkbox.
10. Click **Save**, and reactivate the FlexCard.

**See Also:**

[Understand Grid Configuration Attributes](https://help.salesforce.com/s/articleView?language=en_US&id=ind.media_asm_grid_configurations_for_sfiadsdatagrid.htm)