---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d98e59dbde3d5ea46431ec60889648128a7c3a03a53ee60dfc5ea82e19d69ef0
title: Update the Org with Translations for Picklist Values in Data Type Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_update_translations_datatype_option.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_update_translations_datatype_option.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6916b1a64a97a4d1f43ece682abf305ff3c4c0472d551581408055486bd724db
description: Import the language CSV files and update the translations for picklist values in the Data Type Option object.
products:
  - Consumer Goods
release: "264"
---
# Update the Org with Translations for Picklist Values in Data Type Option

Import the language CSV files and update the translations for picklist values in the Data Type Option object.

### Required Editions

Prepare the CSV language files for the Data Type Option.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54042e45">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54042e45 ">To upload CSV files:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54042e45 ">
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
3. In Operation, select **Update**.
4. In Objects, enter Data Type Option, and select the object from the results.
5. Click **Next**.
6. Click **Upload CSV**, and select the file.
7. Specify the mapping of fields:
    
    1. In the LocalizationKey source header, select the **Record ID** Salesforce field. Select the **Lookup via** operation, and then select **localizationKey** from the dropdown.
    2. In the Translated Text for Short Description Language source header, select the corresponding language.
        
        If Spanish is the org's second language, select **Short Description Language 2**.
    3. In the Translated Text for Description Language source header, select the corresponding language field.
        
        If Spanish is the org's second language, select Description Language 2.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_tip.png)
    
    Tip To avoid the overriding of existing data, make sure that the mapping is accurate and no other fields are mapped.
8. Click **Next**.
9. To run the import process, click **Save & Run**, and then wait for the process to be completed.