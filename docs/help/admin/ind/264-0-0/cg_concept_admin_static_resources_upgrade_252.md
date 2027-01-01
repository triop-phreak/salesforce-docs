---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 864459af1b724a8425df376b6a5457cc3d0bf56fd961dfff3a2d2e0ea838c119
title: Additional Steps to Upgrade Managed Packages to Winter ’25
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_static_resources_upgrade_252.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_252.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b8bddfb3feb7af205539e85e35c068c4c28483eccdf79cedbf545c8bba87710
description: To upload static resources for Winter ’25, perform these steps.
products:
  - Consumer Goods
release: "264"
---
# Additional Steps to Upgrade Managed Packages to Winter ’25

To upload static resources for Winter ’25, perform these steps.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106255e66">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106255e66 ">To upload static resources:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106255e66 ">System Administrator</td>

            </tr>
          </tbody>
        </table>

## Upload Static Resource Files

Download files from RetailRepositoryData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation. The .csv files contain data that you must enter in the corresponding objects of the Salesforce Org to run and use the files without the need to create large amounts of setup data.

If the static resource file uploads data for objects such as Promotion Template, Search Strategy, or System Number, then [Handle Validation Rules](https://help.salesforce.com/s/articleView?id=ind.cg_task_handle_validation_rules.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailRepositoryData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the files from only the RetailRepositoryData/Upgrade/250 folder.
    
    A CSV file that you upload can be dependent on another CSV file. To prevent any errors, we recommend that you upload files in this sequence.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | sObject API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Signature\_Template\_-\_NEW\_252.csv | Signature\_Template\_\_c | Insert | Optional | Direct Store Delivery (DSD) Demo data | New records are added for the DSD and van sales process. |
| Signature\_Flow\_Step\_-\_NEW\_252.csv | Signature\_Flow\_Step\_\_c | Insert | Optional | DSD Demo data | New records are added for the DSD and van sales process. |
| System\_Number\_2\_-\_NEW\_252.csv | System\_Number\_\_c | Insert | Mandatory | DSD Demo data | New records are added for invoice number generation in the DSD and van sales process. |
| System\_Number\_Segment\_-\_NEW\_252.csv | System\_Number\_Segment\_\_c | Insert | Mandatory | DSD Demo data | New records are added for invoice number generation in the DSD and van sales process. |
| Visit\_Template\_-\_MODIFIED\_252.csv | Visit\_Template\_\_c | Upsert | Optional | DSD Demo data | New records are added for the DSD and van sales process. |
| Order\_Template\_-\_MODIFIED\_252.csv | Order\_Template\_\_c | Upsert | Optional | DSD Demo data | New records are added for the DSD and van sales process. |
| Order\_Template\_-\_NEW\_252.csv | Order\_Template\_\_c | Insert | Optional | DSD Demo data | New records are added for the DSD and van sales process. |
| Order\_Item\_Template\_-\_NEW\_252.csv | Order\_Item\_Template\_\_c | Insert | Optional | DSD Demo data | New records are added for the DSD and van sales process. |
| Order\_Item\_Order\_Template\_Association\_-\_NEW\_252.csv | Order\_Item\_Order\_Template\_Association\_\_c | Insert | Optional | DSD Demo data | New records are added for the DSD and van sales process. |
| Order\_Item\_Inventory\_Transaction\_-\_NEW\_252.csv | Order\_Item\_Inventory\_Transaction\_\_c | Insert | Optional | DSD Demo data | New records are added for the DSD and van sales process. |
| Order\_Item\_Rule\_-\_NEW\_252.csv | Order\_Item\_Rule\_\_c | Insert | Optional | DSD Demo data | New records are added for the DSD and van sales process. |
| Mobile\_App\_Domain\_-\_NEW\_252.csv | Sync\_Mobile\_App\_Domain\_\_c | Insert | Mandatory | Application feature | New records are added for the Bluetooth keyboard feature. |
| Mobile\_App\_Picklist\_Mapping\_-\_NEW\_252.csv | Sync\_Mobile\_App\_PL\_Map\_\_c | Insert | Mandatory | Application feature | New records are added for the Bluetooth keyboard feature. |
| Mobile\_App\_Picklist\_Mapping\_Extension\_-\_NEW\_252.csv | Sync\_Mobile\_App\_PL\_Map\_Ext\_\_c | Insert | Mandatory | Application feature | New records are added for the Bluetooth keyboard feature. |

## Upload Penny Perfect Pricing Static Resource Files

To use the Penny Perfect Pricing feature, download files from RetailPPPData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly.").

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailPPPData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the file from the RetailPPPData/Upgrade/250 folder.

A CSV file that you upload can be dependent on another CSV file. To prevent any errors, we recommend that you upload files in this sequence.

If you upload the Order\_Item\_Template\_-\_NEW\_252.csv file from both the RetailRepositoryData and RetailPPPData folders, it can lead to duplication of records. Upload the file only if you haven’t uploaded it from the RetailRepositoryData folder.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | sObject API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Order\_Item\_Template\_-\_NEW\_252.csv | Order\_Item\_Template\_\_c | Insert | Optional | Direct Store Delivery (DSD) Demo data | New records are added for the DSD and van sales process. |
| Order\_Item\_Rule\_-\_NEW\_252.csv | Order\_Item\_Rule\_\_c | Insert | Optional | DSD Demo data | New records are added for the DSD and van sales process. |

## Upload Direct Store Delivery Static Resource Files

To use the Direct Store Delivery (DSD) and Van Sales feature, download files from RetailDSDData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation.

Complete the upload of demo data and sync configuration for Retail Execution.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly.").

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailDSDData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the file from the RetailDSDData/Upgrade/250 folder.

A CSV file that you upload can be dependent on another CSV file. To prevent any errors, we recommend that you upload files in this sequence.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | sObject API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Named\_Query\_-\_NEW\_252.csv | Sync\_Named\_Query\_\_c | Insert | Mandatory | DSD Sync Configuration | New named queries are introduced for the DSD process. |
| Named\_Query\_-\_MODIFIED\_252.csv | Sync\_Named\_Query\_\_c | Upsert | Mandatory | DSD Sync Configuration | DSDInventories named query is modified to query all inventories, including Tour, Vehicle, or User-based inventories. |
| Tracked\_Object\_Config\_-\_MODIFIED\_252.csv | Sync\_Tracked\_Object\_Config\_\_c | Upsert | Mandatory | DSD Sync Configuration | Records are modified to adopt the DSD and van sales process. To identify the tracked objects that are modified, use the Object Api Name column. |