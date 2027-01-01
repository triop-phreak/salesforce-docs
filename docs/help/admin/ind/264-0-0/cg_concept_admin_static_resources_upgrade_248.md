---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f34b28864c2cb24107b24caf5f792c854dd2a4a0e46be3ce394ac6ee53981500
title: Additional Steps to Upgrade Managed Packages to Spring ’24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_static_resources_upgrade_248.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_248.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02a50c70b7d0be25d8a1cb6d21312e1eaff4db0c73bf319a94b68a817c28d581
description: To upload static resources for Spring ’24, perform these steps.
products:
  - Consumer Goods
release: "264"
---
# Additional Steps to Upgrade Managed Packages to Spring ’24

To upload static resources for Spring ’24, perform these steps.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80747e66">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80747e66 ">To upload static resources:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80747e66 ">System Administrator</td>

            </tr>
          </tbody>
        </table>

## Upload Static Resource Files

Download files from RetailRepositoryData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation. The .csv files contain data that must be entered in the corresponding objects of the Salesforce Organization to run and allow usage without the need to create large amounts of setup data.

If the static resource file uploads data for objects such as Promotion Template, Search Strategy, or System Number, then [Handle Validation Rules](https://help.salesforce.com/s/articleView?id=ind.cg_task_handle_validation_rules.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailRepositoryData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the files from only the RetailRepositoryData/Upgrade/246 folder.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important A CSV file that you upload can be dependent on another CSV file. To prevent any errors, we recommend that you upload files in this sequence.

     
| File name | sObject API Name | Operation | Mandatory/Optional | Related To | Nature of Change |
| --- | --- | --- | --- | --- | --- |
| Job\_Definition\_Template\_-\_MODIFIED\_248.csv | Job\_Definition\_Template\_\_c | Upsert | Mandatory | Survey Visualforce page isn’t showing all visit job records. | Fixes the Survey Identification field. |
| Order\_Template\_-\_MODIFIED\_248.csv | Order\_Template\_\_c | Upsert | Optional | DSD Demo data | A new field introduced for the DSD and van sales process. |
| Mobile\_App\_Picklist\_Mapping\_Extension\_-\_NEW\_248.csv | Sync\_Mobile\_App\_PL\_Map\_Ext\_\_c | Insert | Mandatory | The fields Product Type and Category can’t be localized for mobile. | The new record fixes the localization for mobile for all fields. |
| Sales\_Organization\_-\_MODIFIED\_248.csv | Sales\_Organization\_\_c | Upsert | Optional | DSD Demo data | A new field introduced for the DSD and van sales process. |
| Tour\_Template\_-\_MODIFIED\_248.csv | Tour\_Template\_\_c | Upsert | Optional | DSD Demo data | New fields introduced for the DSD and van sales process. |