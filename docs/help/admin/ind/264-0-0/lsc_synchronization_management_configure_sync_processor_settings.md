---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93819fd483db9600c33c73941f52de5c6e70c47e028b30d30b9248797a3d4fe9
title: Configure Sync Processor Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_synchronization_management_configure_sync_processor_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_configure_sync_processor_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b46408b3b4ab34eee91a5a29031f0edc1c430ba2796c2b599cddb3737a829350
description: Define comprehensive guidelines for managing records throughout their lifecycle. Descriptive record handling rules help to ensure regulatory compliance and are crucial for data integrity, efficient information management, and risk mitigation.
products:
  - Life Sciences
release: "264"
---
# Configure Sync Processor Settings

Define comprehensive guidelines for managing records throughout their lifecycle. Descriptive record handling rules help to ensure regulatory compliance and are crucial for data integrity, efficient information management, and risk mitigation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44305e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44305e68 ">To manage sync processor settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44305e68 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Synchronization**, and then select **Sync Processor Settings**.
3. Select processing options and enter a number of retry attempts to meet your business needs.
    
      
    | Setting | Description | Recommended Value |
    | --- | --- | --- |
    | Optimize performance by grouping items | Automatically group transaction items by order within a single transaction. When activated, transaction items sharing the same Operation and Object Type values receive an identical Order field value. Items with the same order value process together as a single batch, which reduces the number of SOQL queries. | Selected |
    | Cancel sync for deleted records | Automatically cancel transactions that try to delete previously deleted records. | Selected |
    | Cancel sync when record isn’t found | Automatically cancel transactions attempting to update nonexistent records. | Selected |
    | Retry sync for locked rows | Automatically retry sync transaction if the Unable to Lock Row error occurs. Retries continue until the transaction is successful or a different error occurs. | Selected |
    | Number of Retry Attempts | The number of retries when a transaction fails. | 3 |
4. Save your work.
5. To push your changes to the Life Sciences Cloud mobile app, create a metadata cache.

#### See Also

- [_Salesforce Help_: Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&type=5&language=en_US)