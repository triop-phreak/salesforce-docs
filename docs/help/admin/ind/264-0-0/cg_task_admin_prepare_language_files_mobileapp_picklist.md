---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3bba920ddd0fa3d7e85ca1c0596617c3ad1c1ebc4eb35dc90ce85828aeea1c2
title: Prepare Language Files for Mobile App Picklist Mapping Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_prepare_language_files_mobileapp_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_prepare_language_files_mobileapp_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d2efee1e5b012a0a5d86c7ffe57bcd222eea69bbb8757b335725c1d2a315250
description: To get the language translation for picklist values in Mobile App Picklist Mapping Extension, identify the language file and update the sales org .
products:
  - Consumer Goods
release: "264"
---
# Prepare Language Files for Mobile App Picklist Mapping Extension

To get the language translation for picklist values in Mobile App Picklist Mapping Extension, identify the language file and update the sales org .

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83204e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83204e60 ">To prepare CSV files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83204e60 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, search for and select **Static Resources**.
2. Download and extract the RetailLocalization resource.
    
    The Mobile App Picklist Mapping Extension and Data Type Option subfolders are downloaded.
3. Open the file with a text editor the language file that contains the translations for the language that you want to import from the Mobile App Picklist Mapping Extension folder.
    
    Language codes are part of the file name. For example, to import Spanish (Spain) translations, use the Mobile App Picklist Mapping Extension\_esES.csv file.
4. Find and replace the <<salesorg>> string with the code of the sales org that you want to update.
    
    For example, 0001.
5. Save the file.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_tip.png)
    
    Tip It’s recommended to save the file as a new file. Use the original file to repeat the process for a different sales org, if necessary.