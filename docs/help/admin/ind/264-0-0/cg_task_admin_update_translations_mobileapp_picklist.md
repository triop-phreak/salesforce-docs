---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44817261a765cbe832f745923c464a7ce78041b78c60e8d574442bcc04dae680
title: Update the Org with Translations for Picklist Values in Mobile App Picklist Mapping Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_update_translations_mobileapp_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_update_translations_mobileapp_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff50a44926739fc3d4e8d0a3bc9c9d89274994660c3db4a717880c68cef2cdc3
description: Import the language CSV files and update the translations for picklist values in the Mobile App Picklist Mapping Extension object.
products:
  - Consumer Goods
release: "264"
---
# Update the Org with Translations for Picklist Values in Mobile App Picklist Mapping Extension

Import the language CSV files and update the translations for picklist values in the Mobile App Picklist Mapping Extension object.

### Required Editions

Prepare the CSV language files for the Mobile App Picklist Mapping Extension.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75215e45">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75215e45 ">To upload CSV files:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75215e45 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note It’s recommended to back up the data before you update the org.

1. From Setup, in the Quick Find box, enter dataloader.io, and then select **dataloader.io**.
2. Click **New Task**, and then select **Import**.
3. Select **Update** as the operation.
4. In Objects, enter Mobile App Picklist Mapping Extension, and select the object from the results.
5. Click **Next**.
6. Click **Upload CSV**, and select the file.
7. Specify the mapping of fields:
    
    1. In the LocalizationKey source header, select the **Record ID** Salesforce field. Select the **Lookup via** operation, and then select **localizationKey** from the dropdown.
    2. In the Translated Text for ShortText Language source header, select the corresponding language.
        
        If Spanish is the org's second language, select ShortText\_Language\_2.
    3. In the Translated Text for Text Language source header, select the corresponding language field.
        
        If Spanish is the org's second language, select Text\_Language\_2.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_tip.png)
    
    Tip To avoid the overriding of existing data, make sure that the mapping is accurate and no other fields are mapped.
8. Click **Next**.
9. To run the import process, Click **Save & Run**, and then wait for the process to be completed.