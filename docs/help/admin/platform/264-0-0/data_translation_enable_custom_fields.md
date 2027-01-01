---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5e9e7ab23b958134c75ed7a3ae65a768d4dffd48bb1587bcaf214cb022ce4d0
title: Enable Data Translation for Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_translation_enable_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_translation_enable_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6a8617993e3777d353ffd3829203476cad2804759eaa35ae444129e67a4e393
description: Allow translation of data stored in custom fields on certain objects and fields. You can enable data translation on custom fields with a type of Text, Text Area, Text Area (Long), Text Area (Rich), and URL.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Enable Data Translation for Custom Fields

Allow translation of data stored in custom fields on certain objects and fields. You can enable data translation on custom fields with a type of Text, Text Area, Text Area (Long), Text Area (Rich), and URL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105597e69">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105597e69 ">To change data translation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105597e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Before enabling data translation for custom fields, you must enable data translation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Data translation requires API version 48.0 or later.

1. From Setup, in the Quick Find box, enter Data Translation Settings, and then select **Data Translation Settings**.
2. Select an object to enable data translation for its custom fields.
    
    Only objects that support data translation are listed.
3. Select the custom fields that you want to make available for data translation.
    
    Data translation can only be enabled on custom fields with a type of Text, Text Area, Text Area (Long), Text Area (Rich), and URL.
4. Save your changes.
5. Make sure that the custom fields you selected are on the object's page layout.
    
    1. Click **Object Manager**, then click the object's name.
    2. Click **Page Layouts**, then click a layout name.
    3. Check the Product Detail section of the page layout. If the field isn't in the Product Detail section, drag and drop it from the palette.
    4. Save the page layout.
    
    Custom fields enabled for translation don't appear in a record's Translations list unless the field is present on the record page layout.

If your B2B Commerce Store supports multiple languages, data translation is available for the selected custom fields through the Translation tab within Product and Product Category. You can also manage your data translations through the Export and Import options within Translation Workbench.

#### See Also

- [Salesforce B2B Commerce and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&type=5&language=en_US)
- [Salesforce B2B Commerce and D2C Commerce Enable Data Translation](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_data_translation.htm&language=en_US)
- [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&release=264.0.0&type=5 "Use Translation Workbench to maintain translated values for metadata and data labels in your Salesforce org. Specify languages for translation and assign translators for each language. Manage translated values for any Salesforce supported language. Translators can maintain translations directly through the workbench, or you can export translation files for bulk translation imports.")
- [Localize Record Alerts](https://help.salesforce.com/s/articleView?id=ind.record_alerts_localize.htm&language=en_US)
- [Manage Objects’ Data Translations](https://help.salesforce.com/s/articleView?id=platform.ls_manage_data_translations.htm&language=en_US)