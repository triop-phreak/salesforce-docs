---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a7de2fe0cbc9014668e697d03f6e83aacc0fd10e3e464b0f75c7a0b3927e710
title: Additional Steps to Upgrade Managed Packages to Summer ’25
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_static_resources_upgrade_256.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_256.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1a6ce01dd14bdd509e18697f96088761b1a2f1adf1ac7ed23e4506f522bb29d
description: To upload demo data for Summer ’25, perform these steps.
products:
  - Consumer Goods
release: "264"
---
# Additional Steps to Upgrade Managed Packages to Summer ’25

To upload demo data for Summer ’25, perform these steps.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78139e66">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78139e66 ">To upload static resources:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78139e66 ">System Administrator</td>

            </tr>
          </tbody>
        </table>

## Upload Static Resource Files

Download files from RetailRepositoryData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation. The .csv files contain data that you must enter into the corresponding objects of the Salesforce Org to run and use the files without the need to create large amounts of setup data.

If the static resource file uploads data for objects such as Promotion Template, Search Strategy, or System Number, then [Handle Validation Rules](https://help.salesforce.com/s/articleView?id=ind.cg_task_handle_validation_rules.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailRepositoryData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the files from only the RetailRepositoryData/Upgrade/254 folder.
    
    The CSV file that you upload is sometimes dependent on another CSV file. To prevent any errors, we recommend that you upload files in the sequence they are listed in the table.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | Object API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Custom\_Permission\_User\_Role\_Mapping\_-\_NEW\_256.csv | Custom\_Permission\_User\_Role\_Mapping\_\_c | Insert | Mandatory | Hybrid persona | Custom permission record is added to user role mapping for hybrid user persona. |
| Order\_Template\_-\_MODIFIED\_256.csv | Order\_Template\_\_c | Upsert | Optional | Direct Store Delivery (DSD) Demo data | Records are modified to add hybrid user role in user roles for DSD related order templates. |
| Order\_Template\_Product\_Selector\_Group\_-\_NEW\_256.csv | Order\_Template\_Product\_Selector\_Group\_\_c | Insert | Optional | Direct Store Delivery (DSD) Demo data | New records are added for the DSD process. |
| Order\_Item\_Template\_-\_MODIFIED\_256.csv | Order\_Item\_Template\_\_c | Upsert | Optional | Direct Store Delivery (DSD) Demo data | Records are modified for the DSD process. |
| Inventory\_Control\_Template\_-\_NEW\_256.csv | Inventory\_Control\_Template\_\_c | Insert | Optional | Direct Store Delivery (DSD) Demo data | New records are added for the DSD process. |
| Order\_Payment\_Template\_-\_NEW\_256.csv | Order\_Payment\_Template\_\_c | Insert | Optional | Direct Store Delivery (DSD) Demo data | Records are added for the DSD process. |
| Order\_Payment\_Inventory\_Transaction\_-\_NEW\_256.csv | Order\_Payment\_Inventory\_Transaction\_\_c | Insert | Optional | Direct Store Delivery (DSD) Demo data | New records are added for the DSD process. |
| Order\_Template\_Order\_Payment\_Template\_-\_MODIFIED\_256.csv | Order\_Template\_Order\_Payment\_Template\_\_c | Upsert | Optional | Direct Store Delivery (DSD) Demo data | Records are modified for the DSD process. |
| Named\_Query\_-\_DELETE\_256.csv | Sync\_Named\_Query\_\_c | Delete | Mandatory | First sync of the day (FSOD) | Removed the ValidStdJobDefinitionLists Named Query. |
| Named\_Query\_-\_MODIFIED\_256.csv | Sync\_Named\_Query\_\_c | Upsert | Mandatory | First sync of the day (FSOD) | Updated the StdJobDefinitionListsWithoutCust Named Query. |

## Upload Direct Store Delivery Static Resource Files

To use the Direct Store Delivery (DSD) and Van Sales feature, download files from RetailDSDData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation.

Make sure to upload demo data and complete the sync configuration for Retail Execution.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailDSDData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the files from the RetailDSDData/Upgrade/254 folder.

The CSV file that you upload is sometimes dependent on another CSV file. To prevent any errors, we recommend that you upload files in the sequence they are listed in the table.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | Object API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Tracked\_Object\_Config\_-\_MODIFIED\_256.csv | Sync\_Tracked\_Object\_Config\_\_c | Upsert | Mandatory | DSD Sync Configuration | Records are modified for the DSD process. |

## Upload Hybrid Data Static Resource Files

For hybrid users, download files from RetailHybridData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation.

Complete the upload of demo data and sync configuration for Retail Execution and Direct Store Delivery.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailHybridData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the files from the RetailHybridData folder.

The CSV file that you upload is sometimes dependent on another CSV file. To prevent any errors, we recommend that you upload files in the sequence they are listed in the table.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | Object API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Sync\_Configuration.csv | Sync\_Config\_\_c | Insert | Optional | Hybrid user | Records are added for the hybrid persona. |
| Named\_Query.csv | Sync\_Named\_Query\_\_c | Insert | Optional | Hybrid user | Records are added for the hybrid persona. |
| Tracked\_Object\_Config.csv | Sync\_Tracked\_Object\_Config\_\_c | Insert | Optional | Hybrid user | Records are added for the hybrid persona. |