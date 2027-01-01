---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8d5255bd6631105d71dabfd785e63ed7c539233822d4f98b1277174c38f43d8
title: Additional Steps to Upgrade Managed Packages to Winter ’26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_static_resources_upgrade_258.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_258.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2fa4e7d83be9e0fa49ec637e987cc698a51f551e3d1bbc2d0dc97273f767c6a
description: To upload demo data for Winter ’26, perform these steps.
products:
  - Consumer Goods
release: "264"
---
# Additional Steps to Upgrade Managed Packages to Winter ’26

To upload demo data for Winter ’26, perform these steps.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32208e66">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32208e66 ">To upload static resources:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32208e66 ">System Administrator</td>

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
5. In dataloader.io, upload the files from only the RetailRepositoryData/Upgrade/256 folder.
    
    The CSV file that you upload is sometimes dependent on another CSV file. To prevent any errors, we recommend that you upload files in the sequence they are listed in the table.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | Object API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| System\_Setting\_-\_NEW\_258.csv | System\_Setting\_\_c | Insert | Mandatory | Direct Store Delivery (DSD) - Tour Checks | Custom system setting is added to allow updates to tour checks for tours that are complete or canceled. |
| Custom\_Permission\_User\_Role\_Mapping\_-\_NEW\_258.csv | Custom\_Permission\_User\_Role\_Mapping\_\_c | Insert | Mandatory | Route sales user | Custom permission record is added to user role mapping for route sales user. |
| Mobile\_App\_Domain\_-\_NEW\_258.csv | Sync\_Mobile\_App\_Domain\_\_c | Insert | Optional | Direct Store Delivery (DSD) - Tour Checks | New records are added for usage and check type picklists values. |
| Mobile\_App\_Picklist\_Mapping\_-\_NEW\_258.csv | Sync\_Mobile\_App\_PL\_Map\_\_c | Insert | Optional | Direct Store Delivery (DSD) - Tour Checks | New records are added for picklist mappings of usage and check type fields. |
| Order\_Template\_-\_MODIFIED\_258.csv | Order\_Template\_\_c | Upsert | Optional | Route sales user | Records are modified to add route sales user role in user roles for DSD related order templates. |

## Upload Direct Store Delivery Static Resource Files

To use the Direct Store Delivery (DSD) and Van Sales feature, download files from RetailDSDData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

Make sure to upload demo data and complete the sync configuration for Retail Execution.

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailDSDData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the files from the RetailDSDData/Upgrade/256 folder.

The CSV file that you upload is sometimes dependent on another CSV file. To prevent any errors, we recommend that you upload files in the sequence they are listed in the table.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | Object API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Named\_Query\_-\_NEW\_258.csv | Sync\_Named\_Query\_\_c | Insert | Mandatory | DSD sync configuration | Records are modified for the DSD process. |
| Named\_Query\_-\_MODIFIED\_258.csv | Sync\_Named\_Query\_\_c | Upsert | Mandatory | DSD sync configuration | Records are modified for the DSD process. |
| Tracked\_Object\_Config\_-\_NEW\_258.csv | Sync\_Tracked\_Object\_Config\_\_c | Insert | Mandatory | DSD sync configuration | Records are modified for the DSD process. |
| Tracked\_Object\_Config\_-\_MODIFIED\_258.csv | Sync\_Tracked\_Object\_Config\_\_c | Upsert | Mandatory | DSD sync configuration | Records are modified for the DSD process. |
| Tour\_Check\_-\_MODIFIED\_258.csv | cgcloud\_\_Tour\_Check\_\_c | Upsert | Optional | DSD | We updated SecurityCheck to SafetyCheck for three tour checks. |

## Upload Hybrid Data Static Resource Files

For hybrid users, download files from RetailHybridData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

Complete the upload of demo data and sync configuration for Retail Execution and Direct Store Delivery.

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailHybridData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the files from the RetailHybridData/Upgrade/256 folder.

The CSV file that you upload is sometimes dependent on another CSV file. To prevent any errors, we recommend that you upload files in the sequence they are listed in the table.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | Object API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Named\_Query\_-\_NEW\_258.csv | Sync\_Named\_Query\_\_c | Insert | Mandatory | Hybrid sync configuration | Records are modified for the hybrid sync configuration. |
| Named\_Query\_-\_MODIFIED\_258.csv | Sync\_Named\_Query\_\_c | Upsert | Mandatory | Hybrid sync configuration | Records are modified for the hybrid sync configuration. |
| Tracked\_Object\_Config\_-\_NEW\_258.csv | Sync\_Tracked\_Object\_Config\_\_c | Insert | Mandatory | Hybrid sync configuration | Records are modified for the hybrid sync configuration. |
| Tracked\_Object\_Config\_-\_MODIFIED\_258.csv | Sync\_Tracked\_Object\_Config\_\_c | Upsert | Mandatory | Hybrid sync configuration | Records are modified for the hybrid sync configuration. |
| Tracked\_Object\_Config\_-\_DELETE\_258.csv | Sync\_Tracked\_Object\_Config\_\_c | Delete | Mandatory | Hybrid sync configuration | Records are removed for the hybrid sync configuration. |

## Upload Route Sales User Data Static Resource Files

For route sales users, download files from RetailRouteSalesData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

Complete the upload of demo data and sync configuration for Retail Execution and Direct Store Delivery.

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailRouteSalesData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the files from the RetailRouteSalesData folder.

The CSV file that you upload is sometimes dependent on another CSV file. To prevent any errors, we recommend that you upload files in the sequence they are listed in the table.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Even if a file upload is marked as optional, the upload depends on the business decision to use specific feature changes within that file. If the business chooses to implement these features, uploading the file is required. Otherwise, it's optional.

     
| File name | Object API Name | Operation | Mandatory or Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Sync\_Configuration.csv | Sync\_Config\_\_c | Insert | Optional | Route sales user | Records are added for the route sales user persona. |
| Named\_Query.csv | Sync\_Named\_Query\_\_c | Insert | Optional | Route sales user | Records are added for the route sales user persona. |
| Tracked\_Object\_Config.csv | Sync\_Tracked\_Object\_Config\_\_c | Insert | Optional | Route sales user | Records are added for the route sales user persona. |