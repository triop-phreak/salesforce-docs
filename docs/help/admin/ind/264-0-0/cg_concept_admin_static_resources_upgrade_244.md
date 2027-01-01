---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e54d96a070ca132e4ad9bb18a21b6cc467e58c216e52e1fcc976e168b4d8def6
title: Additional Steps to Upgrade Managed Packages to Summer ’23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_static_resources_upgrade_244.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_244.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abca67bb446d3ee8ee8082fa04a864ebc7d898fd9e58e2dfcf7cca887201a210
description: To upload static resources for Summer ’23, perform these steps.
products:
  - Consumer Goods
release: "264"
---
# Additional Steps to Upgrade Managed Packages to Summer ’23

To upload static resources for Summer ’23, perform these steps.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49634e66">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49634e66 ">To upload static resources:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49634e66 ">System Administrator</td>

            </tr>
          </tbody>
        </table>

## Upload Static Resource Files

Download files from RetailRepositoryData in Static Resources, and then upload the files to Salesforce by using the dataloader.io insert or upsert operation.

If the static resource file uploads data for objects such as Promotion Template, Search Strategy, or System Number, then [Handle Validation Rules](https://help.salesforce.com/s/articleView?id=ind.cg_task_handle_validation_rules.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note For more information about unmapped fields that require mapping, see [Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5 "After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly."). For fields that don’t require mapping, see [Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Static Resources and select it.
2. Download and extract the RetailRepositoryData.zip static resource file.
3. From Setup, in the Quick Find box, enter Dataloader.io and select it.
4. Click **Launch dataloader.io** and login with your org credentials.
5. In dataloader.io, upload the files from only the RetailRepositoryData/Upgrade/242 folder.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)
    
    Important A CSV file that you upload can be dependent on another CSV file. To prevent any errors, we recommend that you upload files in this sequence.

  
| File name | sObject API Name | Operation |
| --- | --- | --- |
| Mobile\_App\_Picklist\_Mapping\_-\_NEW\_244.csv | Sync\_Mobile\_App\_PL\_Map\_\_c | Insert |
| Mobile\_App\_Picklist\_Mapping\_Extension\_-\_NEW\_244.csv | Sync\_Mobile\_App\_PL\_Map\_Ext\_\_c | Insert |
| Mobile\_Picklist\_Mapping\_Conf.\_-\_NEW\_244.csv | Sync\_Mobile\_App\_PL\_Config\_\_c | Insert |
| Order\_Item\_Inventory\_Transaction\_-\_MODIFIED\_244.csv | Order\_Item\_Inventory\_Transaction\_\_c | Upsert |
| System\_Setting\_-\_NEW\_244.csv | System\_Setting\_\_c | Insert |
| Tracked\_Object\_Config\_-\_MODIFIED\_244.csv | Sync\_Tracked\_Object\_Config\_\_c | Upsert |