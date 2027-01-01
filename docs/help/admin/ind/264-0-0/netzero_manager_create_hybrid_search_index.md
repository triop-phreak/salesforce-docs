---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba7fab1624b44a9f7e81228bfa67efd1d872810a48244133c0cf5cb386f32158
title: Create a Hybrid Search Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_hybrid_search_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_hybrid_search_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7792bccdb49efc61db75151c23066801a3f63ee17a57286fa00a887fef717fbb
description: To provide relevant information to generative AI apps, create a hybrid search index for a data model object (DMO) or an unstructured data model object (UDMO).
products:
  - Net Zero
release: "264"
---
# Create a Hybrid Search Index

To provide relevant information to generative AI apps, create a hybrid search index for a data model object (DMO) or an unstructured data model object (UDMO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d29377e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29377e38 "> To create a search index configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29377e38 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, to ingest Searchable Reference Document and Document Clause objects and fields into Data 360, add the Net Zero Cloud\-specific permissions to the Data Cloud Salesforce Connector permission set. See Add Net Zero Cloud\-Specific Permissions to Data Cloud Salesforce Connector Permissions in [ESG Report Generation with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&language=en_US).

1. From the App Launcher, find and select **Data Cloud**.
2. From the Search Index tab, click **New**.
3. Select **Advanced Setup**, and then click **Next**.
4. On the Select Source Object page, select **Hybrid** as the search type and select default or a custom data space.
5. Assign relevant values to the Searchable Reference Document and Document Clause objects. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d29377e117-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d29377e117-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d29377e117-option" id="d29377e128">Object</th>

            <td style="vertical-align:top;" headers="d29377e117-desc d29377e128">Values</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d29377e117-option" id="d29377e137">Searchable Reference Document</th>

            <td style="vertical-align:top;" headers="d29377e117-desc d29377e137">
              <p>Data Model Object Label: Searchable Reference Document Object</p>
              <p>API Name: ssot__SearchableReferenceDocument__dlm (If you're using the default data
                space)</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d29377e117-option" id="d29377e152">Document Clause</th>

            <td style="vertical-align:top;" headers="d29377e117-desc d29377e152">
              <p>Data Model Object Label: Document Clause</p>
              <p>API Name: ssot__DocumentClause__dlm (If you're using the default data space)</p>
            </td>

          </tr>
        </tbody></table>
6. Click **Next**.
7. Click **Manage Fields** and select the relevant fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d29377e185-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d29377e185-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d29377e185-option" id="d29377e196">Object</th>

            <td style="vertical-align:top;" headers="d29377e185-desc d29377e196">Fields</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d29377e185-option" id="d29377e205">Searchable Reference Document</th>

            <td style="vertical-align:top;" headers="d29377e185-desc d29377e205">
              <p>Name</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d29377e185-option" id="d29377e217">Document Clause</th>

            <td style="vertical-align:top;" headers="d29377e185-desc d29377e217">
              <p>Name and Content</p>
            </td>

          </tr>
        </tbody></table>
8. Save your changes.
9. If the object is Searchable Reference Document, click **Include File Attachments**.
10. Select Content Document Version dlm and save your work.
11. Click **Next**.
12. Select an embedding model for vectorization strategy.
13. Click **Next**.
14. Select the default fields for filtering and click **Next**.
15. Select the default fields for ranking and click **Next**.
16. Select the default search index configuration details and verify the details. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d29377e298-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d29377e298-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d29377e298-option" id="d29377e309">Object</th>

            <td style="vertical-align:top;" headers="d29377e298-desc d29377e309">Values</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d29377e298-option" id="d29377e318">Searchable Reference Document</th>

            <td style="vertical-align:top;" headers="d29377e298-desc d29377e318">
              <p>Search Index Configuration Name: Searchable Reference Document</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d29377e298-option" id="d29377e330">Document Clause</th>

            <td style="vertical-align:top;" headers="d29377e298-desc d29377e330">
              <p>Search Index Configuration Name: Document Clause</p>
            </td>

          </tr>
        </tbody></table>
17. Review the configuration and target data model objects, and save your changes.

After the index is created, verify these values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d29377e358">Object</th>
          <th class="slds-cell-wrap" scope="col" id="d29377e361">Values</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d29377e358">Searchable Reference Document</td>
          <td class="slds-cell-wrap" data-label="Values" headers="d29377e361">
            <p>Index Data Model Object Name: Searchable_Reference_Document_index__dlm</p>
            <p>Chunk Data Model Object Name: Searchable_Reference_Document_chunk__dlm</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Object" headers="d29377e358">Document Clause</td>
          <td class="slds-cell-wrap" data-label="Values" headers="d29377e361">
            <p>Index Data Model Object Name: Document_Clause_index__dlm</p>
            <p>Chunk Data Model Object Name: Document_Clause_chunk__dlm</p>
          </td>
        </tr>
      </tbody></table>

#### See Also

- [Hybrid Search](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index.htm&language=en_US)