---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3dc4a97d940202d5043db8f651fe560b0278f5f3e825fa58aa12196cbefa637
title: Create Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85f13dcdb6fcfd0de95300f771385e52c561fce0f84612ce6a4d8f71993d8ec0
description: To connect and ingest data into Data 360 configure a data source by using a data stream.
products:
  - Net Zero
release: "264"
---
# Create Data Streams

To connect and ingest data into Data 360 configure a data source by using a data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d18231e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18231e41 "> To create data streams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18231e41 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, to ingest Searchable Reference Document and Document Clause objects and fields into Data 360, add the Net Zero Cloud\-specific permissions to the Data Cloud Salesforce Connector permission set. See Add Net Zero Cloud\-Specific Permissions to Data Cloud Salesforce Connector Permissions in [ESG Report Generation with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&language=en_US).

1. From the App Launcher, find select **Data Cloud**.
2. From the Data Streams tab, click **New**.
3. Select **Salesforce CRM**, and click **Next**.
4. Select a Salesforce org and turn on All Objects.
5. Search for and select **Searchable Reference Document**.
6. Click **Next**.
7. Review the fields and deselect the fields that you don't need.
8. Click **Next**.
9. Retain the default data lake object values and for Object Details Category, select **Other**.
10. Click **Next**.
11. Select the default data space.
12. Click **Deploy**.
13. Search for and select the Searchable Reference Document data stream you want to map.
14. Click **Start Data Mapping**.
15. Click **Select Objects**.
    
    The field-mapping canvas shows your source DLOs on the left and target DMOs on the right. You can select the Searchable Reference Document object from your data model.
16. Accept the existing DLO to DMO mapping. Make sure that you map the ContentDocument ID to Content Document.
17. Similarly, create the Document Clause data stream and map it to the Document Clause object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note When you review the fields for the Document Clause object, deselect the Data Source field.
18. Verify that the status of all data streams is Active.

#### See Also

- [Data Streams in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US)
- [Set Up a CRM Salesforce Org Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US)