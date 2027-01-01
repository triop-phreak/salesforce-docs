---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ebca24f4a3597847acada1571926b37a172cfe14d8f0c22af4003074eb770c7
title: Search Index Types in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 107f3bbff82cc3820e67f8560f004303760dbb544201a42aeef370a45dbc326d
description: Understand the differences in how search index types are managed in Data 360.
products:
  - Data 360
release: "264"
---
# Search Index Types in Data 360

Understand the differences in how search index types are managed in Data 360.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212135e48">Search Index Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212135e51">Built In</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212135e54">Managed In</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212135e57">Supported Search Functionality</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212135e60">Documentation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Search Index Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e48 ">Hybrid Search </td>

            <td data-label="Built In" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e51 "><span>Data 360</span></td>

            <td data-label="Managed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e54 "><span>Data 360</span> Search Index tab</td>

            <td data-label="Supported Search Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e57 ">
              <ul>
                <li>Directly query Chunk data model objects (DMOs) and Index DMOs. </li>

                <li>Rebuild action is available.</li>

                <li>Process history is available.</li>

              </ul>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e60 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&amp;type=5&amp;language=en_US" target="_blank"><em><u>Salesforce Help: Create a Hybrid Search Index
                    with Advanced Setup</u></em></a></td>

          </tr>
          <tr class="">
            <td data-label="Search Index Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e48 ">Vector Search</td>

            <td data-label="Built In" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e51 "><span>Data 360</span></td>

            <td data-label="Managed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e54 "><span>Data 360</span> Search Index tab</td>

            <td data-label="Supported Search Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e57 ">
              <ul>
                <li>Directly query Chunk DMOs and Index DMOs. </li>

                <li>Rebuild action is available.</li>

                <li>Process history is available.</li>

              </ul>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e60 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&amp;type=5&amp;language=en_US" target="_blank"><em><u>Salesforce Help: Create a Vector Search Index
                    with Advanced Setup</u></em></a></td>

          </tr>
          <tr class="">
            <td data-label="Search Index Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e48 ">Agentic Data Library (ADL) Index </td>

            <td data-label="Built In" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e51 ">Agentforce Data Library in Setup</td>

            <td data-label="Managed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e54 "><span>Data 360</span> Search Index tab</td>

            <td data-label="Supported Search Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e57 ">
              <p>With file-based search indexes created through ADL:</p>
              <ul>
                <li>Directly query Chunk DMOs and Index DMOs.</li>

                <li>Rebuild action isn't available.</li>

                <li>The citation field is populated.</li>

                <li>Process history is available.</li>

              </ul>
              <p>No changes to the knowledge based ADL indexes. </p>
              <p>No changes to ADL
                indexes on Government Cloud and Data Cloud One configurations.</p>
              <p style="margin-bottom:0;">For
                file-based ADL indexes created between August 2026 and December 2026, Chunk and
                Index DMOs aren't directly queryable, and the citation field is empty. To verify
                indexing for these indexes, use a scoped search query. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_types.htm&amp;release=264.0.0&amp;type=5">Troubleshooting Search Indexes Created Through ADL</a>.</p>
            </td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d212135e60 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Troubleshooting Search Indexes Created Through ADL

This information is only applicable for file-based ADL indexes created between August 2026 and December 2026. To make sure that files uploaded through ADL were successfully indexed, use any of these methods. For file-based ADL indexes created after December 2026, query the Chunk and Index DMOs directly.

- The file status column in ADL UI indicates successful upload and indexing.
- The Records Processed metric and Status label in the **Process History** tab for the search index in Data360.
- A search query scoped by SourceRecordId\_\_c. To get the SourceRecordId\_\_c for a given file, query the source unstructured data model object (UDMO) the SearchIndex was built on, filtered by its FilePath field.
    
    ```
    SELECT Chunk__c
    FROM vector_search(
      TABLE(ADL_<name>_index__dlm),
      'test something',
      'SourceRecordId__c=''<library-id>/<filename>''',
      100
    )
    ```