---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f270ecefb9eb01c133f58e7a6bcd1cdb9d06eb8e76479aae97abacddb25bb45d
title: Additional Steps to Upgrade Managed Packages to Summer ’24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_static_resources_upgrade_250.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_250.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95ca6239b015e1d04e670d2714371de706562b61502350cf8bff373f43fd3c40
description: To upload static resources for Summer ’24, perform these steps.
products:
  - Consumer Goods
release: "264"
---
# Additional Steps to Upgrade Managed Packages to Summer ’24

To upload static resources for Summer ’24, perform these steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
          <colgroup>
            <col>
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>Available in: Lightning Experience </p>
                <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                  <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
                </p>
              </td>

            </tr>
          </tbody>
        </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94480e66">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94480e66 ">To upload static resources:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94480e66 ">System Administrator</td>

            </tr>
          </tbody>
        </table>

## Upload Static Resource Files

Download files from RetailRepositoryData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation. The .csv files contain data that need to be entered in the corresponding objects of the Salesforce Organization to run and allow usage without the need to create large amounts of setup data.

If the static resource file uploads data for objects such as Promotion Template, Search Strategy, or System Number, then [Handle Validation Rules](https://help.salesforce.com/s/articleView?id=ind.cg_task_handle_validation_rules.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailRepositoryData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. Open the Sync\_Configuration\_-\_MODIFIED\_250.csv file at RetailRepositoryData/Upgrade/248 in a text editor.
    1. Replace the existing values of these fields as follows:
        
         
        | Field | Value |
        | --- | --- |
        | ClientApp Id: | TquilaONE |
        | Name: | TquilaONE |
    2. Save your changes.
6. In dataloader.io, upload the files from only the RetailRepositoryData/Upgrade/248 folder.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important A CSV file that you upload can be dependent on another CSV file. To prevent any errors, we recommend that you upload files in this sequence.

  
| File name | sObject API Name | Operation |
| --- | --- | --- |
| Signature\_Template\_-\_NEW\_250.csv | Signature\_Template\_\_c | Insert |
| Signature\_Flow\_Step\_-\_NEW\_250.csv | Signature\_Flow\_Step\_\_c | Insert |
| Inventory\_Control\_Template\_-\_MODIFIED\_250.csv | Inventory\_Control\_Template\_\_c | Upsert |
| Order\_Template\_-\_NEW\_250.csv | Order\_Template\_\_c | Insert |
| Order\_Item\_Template\_-\_NEW\_250.csv | Order\_Item\_Template\_\_c | Insert |
| Order\_Item\_Template\_-\_MODIFIED\_250.csv | Order\_Item\_Template\_\_c | Upsert |
| Order\_Item\_Order\_Template\_Association\_-\_NEW\_250.csv | Order\_Item\_Order\_Template\_Association\_\_c | Insert |
| Order\_Item\_Inventory\_Transaction\_-\_NEW\_250.csv | Order\_Item\_Inventory\_Transaction\_\_c | Insert |
| Batch\_Process\_Configuration\_-\_MODIFIED\_250.csv | Batch\_Process\_Configuration\_\_c | Upsert |
| Mobile\_App\_Picklist\_Mapping\_-\_NEW\_250.csv | Sync\_Mobile\_App\_PL\_Map\_\_c | Insert |
| Mobile\_App\_Picklist\_Mapping\_Extension\_-\_NEW\_250.csv | Sync\_Mobile\_App\_PL\_Map\_Ext\_\_c | Insert |
| Sync\_Configuration\_-\_MODIFIED\_250.csv | Sync\_Config\_\_c | Upsert |
| System\_Setting\_-\_NEW\_250.csv | System\_Setting\_\_c | Insert |
| Tracked\_Object\_Config\_-\_NEW\_250.csv | Sync\_Tracked\_Object\_Config\_\_c | Insert |
| Tracked\_Object\_Config\_-\_MODIFIED\_250.csv | Sync\_Tracked\_Object\_Config\_\_c | Upsert |

## Upload Direct Store Delivery Static Resource Files

Download files from RetailDSDData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation.

Ensure that the upload of demo data and sync configuration for Retail Execution are complete.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly.").

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailDSDData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the file from the RetailDSDData/Upgrade/248 folder.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important A CSV file that you upload can be dependent on another CSV file. To prevent any errors, we recommend that you upload files in this sequence.

  
| File name | sObject API Name | Operation |
| --- | --- | --- |
| Named\_Fetch\_Tree\_Node\_-\_NEW\_250.csv | Sync\_Named\_Fetch\_Tree\_Nodes\_\_c | Insert |
| Named\_Query\_-\_NEW\_250.csv | Sync\_Named\_Query\_\_c | Insert |
| Sync\_Configuration\_-\_NEW\_250.csv | Sync\_Config\_\_c | Insert |
| Tour\_Check\_-\_MODIFIED\_250.csv | Tour\_Check\_\_c | Insert |
| Tracked\_Object\_Config\_-\_NEW\_250.csv | Sync\_Tracked\_Object\_Config\_\_c | Insert |