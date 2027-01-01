---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a1d918ee45eb3fb0df05c65bdc7af5f91fe797cdffa9544d175f9b748dc25e8
title: Create Search Retrievers for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_search_retrievers_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_search_retrievers_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0a061a10c3f27e2fc8240dfca46eb6c4ba14c921c5556a4f8f3a4e6b0f900c9
description: Use retrievers to conduct searches on search indexes and provide relevant results to agents, prompt templates, flows, and other features.
products:
  - Net Zero
release: "264"
---
# Create Search Retrievers for Data 360

Use retrievers to conduct searches on search indexes and provide relevant results to agents, prompt templates, flows, and other features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d21654e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21654e40 ">To create a search retriever:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21654e40 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Data Cloud**.
2. On the Einstein Studio tab, select **Retrievers**, and click **New Retriever**.
3. Select Individual Retriever as the retriever type, and click **Next**.
4. Select Data Cloud as the data source for the retriever.
    1. Select the data space in Data 360 where the search index resides.
    2. Select the Searchable Reference Document as the data model object (DMO) associated with the search index.
    3. Select the search index you created for the [Searchable Reference Document object](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_hybrid_search_index.htm&language=en_US).
    4. Click **Next**.
5. (Optional) Define filters to narrow the search results and click Next.
6. Configure which information to return and how much.
    1. Specify the maximum number of results to return.
    2. Specify the fields that you want to retrieve. For each selected field, enter these field labels for the retrieved information, and select **Related Attributes** in the field name, select the related chunk DMO, and then select the attribute.
        
        Field Label: Chunk, Field Name: Chunk DMO Name > Chunk
        
        Field Label: Source Record Id, Field Name: Chunk DMO Name > Source Record Id
    3. Click **Next**.
7. Review your selections and save your changes.
8. Specify the retriever's name and an optional description.
9. Save your changes.
10. Similarly, create another retriever for the Document Clause object.
11. To use the retriever in prompt templates, activate a retriever version. See [Activate or Deactivate a Retriever Version](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version_activate.htm&language=en_US).

To get the most relevant information from multiple searches or data sources, use an ensemble retriever. See [Create an Ensemble Retriever](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_ensemble_create.htm&language=en_US).