---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d591fa9f1f7a6915fbf9029c0f09c23351c17226ab61faa6c7cce32bf9316485
title: Store or Remove Deleted CRM Connector Data Stream Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crm_store_deleted_data_stream_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crm_store_deleted_data_stream_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afe56cb1ec8ac5be6ba00734c87990746ee59bafabba681cd2e22b4b9a8c6a9b
description: Store soft deleted data stream records that have been in the Salesforce Recycle Bin for up to 15 days. To store deleted data stream records, create a Deleted Record data lake object (DLO). You can use this DLO to view your stored records and use them in Data 360. For example, you can use the Deleted Record DLO to store deleted contacts outside of your Recycle Bin. You can only store deleted records of structured data streams.
products:
  - Data 360
release: "264"
---
# Store or Remove Deleted CRM Connector Data Stream Records

Store soft deleted data stream records that have been in the Salesforce Recycle Bin for up to 15 days. To store deleted data stream records, create a Deleted Record data lake object (DLO). You can use this DLO to view your stored records and use them in Data 360. For example, you can use the Deleted Record DLO to store deleted contacts outside of your Recycle Bin. You can only store deleted records of structured data streams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d83249e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83249e71 ">To create and delete a Deleted Record DLO</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83249e71 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;"><span>Data 360</span> Architect permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Store Deleted CRM Connector Data Stream Records

To store soft deleted records, create a Deleted Record DLO from the **Data Streams** tab.

You can only store soft deleted data stream records that have been in the Salesforce Recycle Bin for up to 15 days.

[Learn more about the rules and guidelines for deleted records](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_getdeleted.htm).

[Learn more about the Salesforce data deletion mechanism.](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360a-starter-data-bundles.html)

You can't store deleted [Knowledge\_\_kav data stream records](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_Knowledge__kav.html).

1. In the Data 360 app, go to the **Data Streams** tab and select a data stream associated with the Salesforce CRM connector.
2. Make sure that that the data stream has a “IsDeleted” field by reviewing the Field Name column. This field indicates that a record is in the Salesforce Recycle Bin, and is normally needed to create the Deleted Record DLO.
    1. If your data stream doesn’t have a “IsDeleted” field, click **Add Source Fields** and add the field API name “IsDeleted\_\_C”.
3. From the dropdown menu on the top-right, select **Store Deleted Records**.

You can view your data stream’s new Deleted Record DLO and check its status under the **Data Lake Objects** tab. If you delete a data stream, its associated Deleted Record DLO is also deleted.

## Remove Stored Deleted Records

You can remove stored deleted records by removing the Deleted Record DLO through the **Data Streams** tab. Upon deletion, the DLO and all its associated data are removed permanently. You can’t remove this DLO directly from the Data Lake Objects tab.

1. In the Data 360 app go to the **Data Streams** tab.
2. Select the data stream whose stored records you want to delete.
3. From the dropdown menu on the top-right, select **Remove Stored Deleted Records**.
4. Confirm deletion, or if prompted, follow the instructions on screen to delete any dependencies that prevent the Deleted Record DLO from being removed.

The stored records are now deleted, including all the data assigned to them. You can’t access the permanently deleted records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note When you delete a data stream that has stored records, the stored records are also deleted.