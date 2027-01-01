---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6b4aeff0d2d51778a4176edfc92e323957b98947b35f2443f28a7dd278460fb
title: Enable Data Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_translation_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_translation_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5108f751a6faf9d910a51b2b6299f9715ab86ee8bc4e95642bfcdff49d4d0066
description: Allow translation of data stored in certain objects and fields.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Enable Data Translation

Allow translation of data stored in certain objects and fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173011e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173011e69 ">To view company information:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173011e69 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173011e69 ">To change company information:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173011e69 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Before enabling data translation, note these important considerations:

- Data translation requires API version 48.0 or later.
- Data translation counts against your Salesforce org’s storage limits.
- Data translation is available on some objects and fields. For example, data translation is available on the Industries Record Alert, Product, and Product Category objects.

1. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**.
2. In the Organization Detail section, click **Edit**.
3. Select **Enable Data Translation**.
4. Click **Save**.
    
    Data translation is available for the Name and Description fields through the Translation tab within Product. You can also manage your data translations through the Export and Import options within Translation Workbench.

Optionally, enable data translation for custom fields.

#### See Also

- [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&release=264.0.0&type=5 "Use Translation Workbench to maintain translated values for metadata and data labels in your Salesforce org. Specify languages for translation and assign translators for each language. Manage translated values for any Salesforce supported language. Translators can maintain translations directly through the workbench, or you can export translation files for bulk translation imports.")
- [Salesforce B2B Commerce and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&type=5&language=en_US)
- [Salesforce B2B Commerce and D2C Commerce Enable Data Translation](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_data_translation.htm&language=en_US)
- [Data and File Storage Allocations](https://help.salesforce.com/s/articleView?id=xcloud.overview_storage.htm&type=5&language=en_US)
- [Localize Record Alerts](https://help.salesforce.com/s/articleView?id=ind.record_alerts_localize.htm&language=en_US)
- [Manage Objects’ Data Translations](https://help.salesforce.com/s/articleView?id=platform.ls_manage_data_translations.htm&language=en_US)