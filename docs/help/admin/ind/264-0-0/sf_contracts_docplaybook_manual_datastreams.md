---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c1d47334c61c2b71a16de9ad96da888403759fd4804caa4363f74546ac01d21
title: Manually Configure Document Playbook Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_manual_datastreams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_datastreams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a93e31885719fa232bb59a1aa5120aab6b3a72f5caec6f6f501c95588d9270d2
description: Create and map the data streams that ingest Document Playbook content and file metadata into Data 360 (Data Cloud). Complete this task after you give the Data Cloud Salesforce Connector the required permissions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Manually Configure Document Playbook Data Streams

Create and map the data streams that ingest Document Playbook content and file metadata into Data 360 (Data Cloud). Complete this task after you give the Data Cloud Salesforce Connector the required permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72649e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72649e69 ">To manually configure Document Playbook data streams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72649e69 ">
              <p>Data Cloud Architect [Home Org] </p>
              <p>OR</p>
              <p>Data Cloud One [Companion Org]</p>
              <p> AND
              </p>
              <p style="margin-bottom:0;">Document Playbook Designer, CLM Admin User, and Contracts AI User</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, configure the Data Cloud Salesforce Connector. See [Manually Configure Document Playbook Data Streams and Search Index](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_index.htm&release=264.0.0&type=5 "If you don't want to use the index that the Document Playbook Data Kit creates, manually set up the data streams and search index that ingest and index playbook content in Data 360. Start here to give the Data Cloud Salesforce Connector the required permissions, and then complete the data streams and search index child tasks. The Document Playbook Data Kit deployment remains the recommended configuration.").

1. Create data streams to ingest Document Playbook content and file metadata into Data 360 (Data Cloud).
    1. In Data Cloud, go to Data Streams, and click **New**.
    2. Select **Salesforce CRM**, and click **Next**.
    3. Click **View Objects**.
    4. Select these objects, and then click **Next**.
        
        - ContentDocument
        - ContentVersion
        - ContentDocumentLink
        - DocumentPlaybook
        - DocumentPlaybookVersion
    5. For each object, select **Other** as the object category.
    6. If a field label exceeds 40 characters, you must shorten it. Click the **Edit** icon next to the field name, update the label, and click **Apply**.
    7. Click **Next**, and then click **Deploy**.
2. Configure the data streams.
    
    Repeat these substeps for each data stream you created. Each stream corresponds to a data lake object (DLO) that you map to a data model object (DMO). Use the field mapping tables in the substeps below to pair each DLO field with its DMO field.
    
    1. Click a data stream.
        
        A data stream name has the "\_Home" suffix appended to the object name. For example, ContentDocument is ContentDocument\_Home.
    2. In the Data Mapping section, click **Start**.
    3. In the Data Model entities section, click **Select Objects**.
    4. Search for the corresponding DMO, and click the Add icon to map the objects.
        
         
        | Data Lake Object (DLO) | Data Model Object (DMO) |
        | --- | --- |
        | ContentDocument | Content Document |
        | ContentVersion | Content Document Version |
        | ContentDocumentLink | Content Document Relationship |
        | DocumentPlaybook | Document Playbook |
        | DocumentPlaybookVersion | Document Playbook Version |
    5. Click **Done**.
        
        The source DLO fields appear on the left, and the target DMO fields appear on the right.
    6. Map each DLO field to its corresponding DMO for Content Document.
        
         
        | Data Lake Object (DLO) | Data Model Object (DMO) |
        | --- | --- |
        | Latest Published Version ID | Latest Published Version |
        | Publish Status | Content Document Publish Status |
        | Size | Content Size |
        | Content Modified Date | Content Modified DateTime |
    7. Map each DocumentPlaybook DLO field to the Document Playbook DMO fields.
        
         
        | Data Lake Object (DLO) Field | Data Model Object (DMO) Field |
        | --- | --- |
        | CreatedById | CreatedById |
        | CreatedDate | CreatedDateTime |
        | Description | Description |
        | Id | Id |
        | LastModifiedById | LastModifiedById |
        | LastModifiedDate | LastModifiedDateTime |
        | Name | DocumentPlaybookName |
        | Status | Status |
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
        
        Note The DLO type for ContentVersion is Directory Table. For ContentVersion (DLO) to Content Document Version (DMO), mapping happens automatically on the user's behalf.
    8. Click **Save & Close**.
    9. Map DocumentPlaybookVersion DLO to the Document Playbook Version DMO.
        
         
        | Data Lake Object (DLO) Field | Data Model Object (DMO) Field |
        | --- | --- |
        | CreatedById | CreatedById |
        | CreatedDate | CreatedDateTime |
        | Description | Description |
        | DocumentPlaybookId | DocumentPlaybookId |
        | Id | Id |
        | LastModifiedById | LastModifiedById |
        | LastModifiedDate | LastModifiedDateTime |
        | Name | DocumentPlaybookVersionName |
        | Status | Status |
        | VersionNumber | VersionNumber |
    10. Map each ContentDocumentLink DLO field to the Content Document Relationship DMO.
        
          
        | Data Lake Object (DLO) Field | Data Model Object (DMO) Field | Notes |
        | --- | --- | --- |
        | ContentDocument : Content Document Id | Content Document Relationship Id | Primary Key |
        | LinkedEntity | Related Item |   |
        | SystemModStamp | Last Modified Date |   |

Next, create the hybrid search index that risk analysis uses. See [Manually Create a Document Playbook Search Index](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_search_index.htm&release=264.0.0&type=5 "Create the hybrid search index that Salesforce uses to match contract sections against document playbook content during risk analysis. Complete this task after you configure the Document Playbook data streams.").