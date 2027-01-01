---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97fd6b788da00f049c36cc287d169ec22e59e5825b439686281d2db00235f9da
title: Map Data for a Clean Room Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_map_data_for_a_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_map_data_for_a_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efd3dc4de3f4f02eb3dc3d30702c12adbcfceb3508c77df0035e3e46a5fda9e1
description: Create a mapped template to save data mappings for a specific use case. Create a template before you create a clean room collaboration. You can also map data when you create a collaboration or accept a collaboration invitation.
products:
  - Data 360
release: "264"
---
# Map Data for a Clean Room Use Case

Create a mapped template to save data mappings for a specific use case. Create a template before you create a clean room collaboration. You can also map data when you create a collaboration or accept a collaboration invitation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition (home org)</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d250467e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250467e58 ">To map data for a use case:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250467e58 ">Permission set: Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If you haven’t created the user segments to associate with the clean room, see [Prepare Your Data for a Clean Room](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_prepare_data.htm&release=264.0.0&type=5 "To share segments in a clean room, complete these steps to prepare your data. Preparation includes required steps such as ingesting the data, mapping the data lake object (DLO) to a data model object (DMO), hashing fields to protect personal information, and creating segments. You can share segments only in a clean room.").

If you’re a provider using AWS Clean Rooms, see [Preparing data tables for queries in AWS Clean Rooms](https://docs.aws.amazon.com/clean-rooms/latest/userguide/prepare-data.html). If you’re a consumer mapping data to collaborate with an AWS-based provider, see [Data types](https://docs.aws.amazon.com/clean-rooms/latest/sql-reference/s_Supported_data_types.html) for more information on permitted data types.

1. In Data 360, on the Clean Rooms tab, under Mapped Templates, select **New**.
2. Select your role for the use case.
3. Select the use case.
4. Select a data space and a data model object.
5. Click **Next**.
6. For each attribute, click the edit icon and select the DMO and the attribute to map.
7. Select the path for the attribute.
    
    The path length determines the time required to process query results. To save time, use the shortest path. Select a longer path only when the query runs through other DMOs or tables.
8. Click **Save**.
9. Select **Preview** to review the mapped data and verify the field mappings.
10. To map to a subset of an attribute, apply a filter. Applying a filter is recommended for large datasets.
    1. Select the mapping field’s filter icon.
    2. Select the operator, and enter a value for the filter.
    3. Click **Save**.
11. After mapping all the fields, click **Next**.
12. Enter a template name and add an optional description.
13. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If you’re mapping data for identity boost, you must share personally identifiable information (PII) in unhashed form with the identity provider. Identity boost doesn’t use hashing because address normalization variations (for example, different abbreviations of the same street address) produce different hash values, and reduce match quality. Before you map data, confirm that you have the required consumer consents and comply with applicable data usage agreements and privacy regulations. Data processing can occur outside your Salesforce region where your data is stored.

- **[Delete Clean Room Mapped Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_delete_mapped_template.htm&release=264.0.0&type=5)**  
    You can delete a mapped template if it’s not associated with an active clean room collaboration.
- **[Clone Clean Room Mapped Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_clone_mapped_template.htm&release=264.0.0&type=5)**  
    Clone a mapped template to reuse its data mappings as a starting point for a new template, without mapping each attribute from scratch.