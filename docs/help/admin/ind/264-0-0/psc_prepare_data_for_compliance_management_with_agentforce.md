---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3b4e37eb6f608a22057fc5f2ea71f7f355f89eaedd6c571b4c8ebc00892dd26
title: Prepare Data for Compliance Management with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_prepare_data_for_compliance_management_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_prepare_data_for_compliance_management_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 523082ac008498749af15605a73bfe3c35581d02e3ac03b90b72b0cb3a12971c
description: Upload the policy documents and obtain the retriever ID.
products:
  - Public Sector
release: "264"
---
# Prepare Data for Compliance Management with Agentforce

Upload the policy documents and obtain the retriever ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Set Up Policy Documents in Salesforce

To ensure the AI agent provides accurate, informed responses, upload your policy document to the Agentforce Data Library. It uses grounding to index the document's content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112566e84">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112566e84 ">To set up Agentforce Data Libraries:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112566e84 ">Data Cloud Admin permission set</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Data Library, and then select **Agentforce** **Data Library**.
2. Create a new library in the Agentforce Data Library. See [Create a Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_create.htm&language=en_US).
3. Upload the policy document. See [Use Uploaded Files](https://help.salesforce.com/s/articleView?id=ai.data_library_file_upload.htm&language=en_US).
4. Wait for some time.
5. Verify that the upload document is chunked and indexed.
    1. From App Launcher, enter and select **Query Editor**.
    2. Create a new workspace.
    3. Click **Data Lake Objects**, and select **FileUDMO\_SI\_chunk\_\_dlm**.
    4. Click **Create Query** and in the query text box, enter this query:
        
        ```
        SELECT "ChunkSequenceNumber__c", "Chunk__c", "RecordId__c","SourceRecordId__c"
        FROM "FileUDMO_SI_chunk__dll"
        WHERE "SourceRecordId__c" LIKE '%/article_12.pdf'
        LIMIT 10
        ```
        
        Replace article\_12.pdf with the name of the policy document that you uploaded.
    5. Run the query.
6. Get the retriever ID.
    1. From App Launcher, enter and select **AI Models** (formerly Einstein Studio).
    2. Click **Retrievers**.
    3. Open the retriever record with the name File\_data\_library\_name.
    4. Note down the API Name of the record to be used as the retriever ID.

#### See Also

- [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&language=en_US)