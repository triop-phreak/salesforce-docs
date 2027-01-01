---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d996e9d3f7e10634d9907d48c3bb3ea8ba4e61fd389bf8a0819e0be30fd0228
title: Manually Create a Document Playbook Search Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_manual_search_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_search_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 291967abfe200258d834d72df6e22163a7366d5237d128dc7a80ca66f8708797
description: Create the hybrid search index that Salesforce uses to match contract sections against document playbook content during risk analysis. Complete this task after you configure the Document Playbook data streams.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Manually Create a Document Playbook Search Index

Create the hybrid search index that Salesforce uses to match contract sections against document playbook content during risk analysis. Complete this task after you configure the Document Playbook data streams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41309e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41309e69 ">To manually create a Document Playbook search index:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41309e69 ">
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

Before you begin, configure the Document Playbook data streams. See [Manually Configure Document Playbook Data Streams](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_datastreams.htm&release=264.0.0&type=5 "Create and map the data streams that ingest Document Playbook content and file metadata into Data 360 (Data Cloud). Complete this task after you give the Data Cloud Salesforce Connector the required permissions.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_tip.png)

Tip If you need custom chunking, embedding, or preprocessing behavior, clone the data kit's index and modify it instead of creating an index from scratch. Cloning preserves the field mappings that the Document Playbook data streams depend on.

Create the search index.

1. From the App Launcher, find and select **Data Cloud**.
2. On the Search Indexes tab, click **New**, and select **Advanced Setup**.
    
    Search Index Builder opens in a new tab.
3. For Search Type, select **Hybrid Search**.
4. Select the data space that contains Document Playbook data.
5. For data model object label, select **Document Playbook Version**.
6. Click **Include File Attachments**, and select **Content Document Version**.
7. In the File Extension list, delete all extensions except pdf, docx, and xlsx, and then click **Next**.
8. For parsing and pre-processing, keep the default sections, and click **Next**.
9. Click **Manage Fields**, and select **Status**.
10. Save your changes.
11. For Embedding Model, select **E5 Large V2 Embedding Model**, and then click **Next**.
12. Under filtering, expand the Direct Fields and Related Fields sections, and then drag the corresponding fields into **Selected fields**.
13. Modify the field API name for Document Playbook to make it unique.
    
        
    | Related Field Section | Related DMO Label | Related DMO Field Label | Relationship Path | Field API Name |
    | --- | --- | --- | --- | --- |
    | Direct Fields | Document Playbook | Document Playbook Id | Document Playbook.Document Playbook Id > Document Playbook Version.Document Playbook | DocumentPlaybookId\_\_c |
    |   | Document Playbook Version | Document Playbook Version Id | NA | Id\_\_c |
    |   | Document Playbook Version | Status | NA | Status\_\_c |
    | Related Fields | Content Document Relationship | Content Document | Content Document Relationship.Related Item > Document Playbook Version.Document Playbook Version Id | ssot\_\_ContentDocumentId\_\_c |
    |   | Content Document Relationship | Data Source | NA | DataSource\_\_c |
14. Click **Next**.
15. Review the configuration, and then save and build the search index.
16. Return to Document Playbook Settings. In Document Playbook Indexing, select the new search index from the Search Index list.
17. Save your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_tip.png)
    
    Tip Before you use a manually configured index in production, test it with playbooks and contract documents that have tracked changes, and verify risk analysis results.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note After the index is built, Document Playbook Version chunk and Document Playbook Version index DLOs are created. Segmented content is stored in the chunk object, and numeric relevance scores are stored in the index object.