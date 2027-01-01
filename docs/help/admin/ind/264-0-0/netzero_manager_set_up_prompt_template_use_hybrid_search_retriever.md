---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad6e51d4b41e476c00bf5048c1ee6961caadfb2d2ad6e5f9e3551d9fb4e98392
title: Set Up Prompt Template to Use Hybrid Search Retriever
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_set_up_prompt_template_use_hybrid_search_retriever.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_up_prompt_template_use_hybrid_search_retriever.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bae2d5cdf60ab14a4954242731d25e85efdfd9a5629dcd1c283e59516764e69b
description: Set up the Generate Search Response prompt template that gets data-driven and consistent output from the hybrid search retrievers that you created.
products:
  - Net Zero
release: "264"
---
# Set Up Prompt Template to Use Hybrid Search Retriever

Set up the Generate Search Response prompt template that gets data-driven and consistent output from the hybrid search retrievers that you created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d42362e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42362e38 "> To manage prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42362e38 ">Prompt Template Manager permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Prompt Builder**.
2. Find and select **Generate Search Response**.
3. Click **Save As**, and select **Save as a New Version**.
4. Select and delete the text REPLACE\_RETRIEVER\_HERE.
5. Click **Insert Resource**.
6. Select **Search** > **Configure Search**.
7. Select the retriever you created for the Searchable Reference Document object.
8. In Template Settings, configure the search parameters for the retriever.
    1. In Search Text, select **Resources** > **Free Text** > **Search Query**.
    2. In Output Fields, select both **Chunk** and **Source Record Id**.
    3. Enter the number of results you want the retriever to return.
9. Click **Apply and Insert**.
10. Save and activate the prompt template.
11. Similarly, to fetch records from Document Clause, set up the prompt template to use the retriever for the Document Clause object.

#### See Also

- [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US)
- [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&type=5&language=en_US)