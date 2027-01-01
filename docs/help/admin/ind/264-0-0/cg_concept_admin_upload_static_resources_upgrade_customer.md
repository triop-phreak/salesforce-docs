---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8f00208b1b54f1ab99337d46963ecdb9e0be6ec0b863be808ef3afa5d6f29cf
title: Static Resource for Upgrade Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_upload_static_resources_upgrade_customer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upload_static_resources_upgrade_customer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 624fd3e9342cd8950f6e545120bf5b1ded57540820fe5678094b79841449de8d
description: While upgrading your managed package, upload multiple files from Static Resources to Salesforce by using dataloader.io.
products:
  - Consumer Goods
release: "264"
---
# Static Resource for Upgrade Managed Packages

While upgrading your managed package, upload multiple files from Static Resources to Salesforce by using dataloader.io.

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
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important When you upload data through Static Resource, upload data for each release in sequential order. Each upload builds upon the previous version for compatibility and ensures the managed package features function properly. Don’t skip a data upload for one release and directly upload data for a later release.

.csv files contain data that need to be entered in the corresponding objects of the Salesforce Organization to run and allow usage without the need to create large amounts of setup data.

.csv files contain data such as:

- Templates for multiple application objects
- Mobility picklist information and translations
- Basic system configurations
- Synchronization setup
- Mobile app themes

The data in .csv files can change after every release, and the upgraded managed packages store this data in the objects and the packages can even adapt this data based on the requirement. It's important to not just import the data as provided with the new release, but it's mandatory to check whether the updates still fit your requirements without overriding important custom modifications.

For this purpose, we've provided these files in multiple versions:

- Object\_XYZ.csv: This is the plain installation file, which always contains the latest information of all records. Customers who are starting from scratch can use these files.
- Object\_XYZ - NEW 236.csv: This file contains only new records and if you have an upgraded version, these files don't prevent you to upload these records. Some changes, such as new sync rules, are important; ensure that you make the decision carefully. We recommend that you install all new records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note For completely new .csv Files or objects, no separate new file is provided because it would have been a 1:1 copy of the file. Download files from RetailRepositoryData in Static Resources, and then upload the files to Salesforce by using dataloader.io. Use all files in the List of Static Resource Files to Upload topic that don't have a special comment on the upgrade case.
- Object\_XYZ - MODIFIED 236.csv - This file contains only modified records for the object that's provided in an earlier release, and is now updated with certain values. If these updates fit your requirements, revisit the updates at a later point of time (for example, if you need a change in your basic configuration or if you want to know whether the existing settings are sufficient). Some changes, such as new sync rules, are important; ensure that you make the decision carefully. We recommend that you install all new records.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Most template data is provided only for the 0001 Sales Organization;to use different Sales Organizations, take further steps as necessary. If you adapt records that are provided for the 0001 Sales Organization as a .csv file, consider the previously steps mentioned for an upgrade process.

For example, if you adapt the Order\_Template\_0001 record, then two cases can occur:

- If there's no change in the Order\_Template\_0001 record in a subsequent release and considering an upgrade case, observe only the .csv files for the NEW and MODIFIED records, and your adaptation remains (the record isn't included because its values didn’t change from the Managed Package perspective).
- If changes are applicable for the Order\_Template\_0001 record in a subsequent release that can revert the values that you adapted, find the records in the modified .csv file and make a decision whether to take over changes in the release. Before uploading the files, perform the required modifications.

- **[Record Type Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_map_recod_types.htm&release=264.0.0&type=5)**  
    After you upload a file by using dataloader.io, use this table to identify the fields that aren't mapped and then map the fields accordingly.
- **[Unmapped Fields](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_unmap_record_types.htm&release=264.0.0&type=5)**  
    When you upload a static resource file by using dataloader.io, don't map these fields.
- **[Additional Steps to Upgrade Managed Packages to Spring ’26](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_260.htm&release=264.0.0&type=5)**  
    To upload demo data for Spring ’26, perform these steps.
- **[Static Resources Upload for Earlier Releases](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_deploy_previous_release_static_resources.htm&release=264.0.0&type=5)**  
    Before you upload static resources for the current release, we recommend to upload or make sure that the static resources for the previous release have been uploaded sequentially.