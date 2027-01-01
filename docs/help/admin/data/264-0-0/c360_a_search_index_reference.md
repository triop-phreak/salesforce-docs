---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38d65a8bc950953bedc50a72d9102b22c3d1b3c6a1b8985e91c7c31a8f387950
title: Search Index Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c4d8b1251ed2fb525565549d228332c3dd98fef4b10fa57a899dec2903946e1
description: Data 360 search supports many different file formats with unstructured data, embedding models, and pre-filter operations on search results.
products:
  - Data 360
release: "264"
---
# Search Index Reference

Data 360 search supports many different file formats with unstructured data, embedding models, and pre-filter operations on search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Supported Embedding Models

Data 360 supports these embedding models.

  
| Model | Modality | Max Sequence/Input length |
| --- | --- | --- |
| [E5 Large V2 Embedding Model](https://huggingface.co/intfloat/e5-large-v2) | Text | 512 tokens |
| [Multilingual E5 Large Embedding Model](https://huggingface.co/intfloat/multilingual-e5-large) | Text | 512 tokens |
| [Salesforce Embedding V2 Small](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_sfr_v2_small.htm&release=264.0.0&type=5 "The SFR-v2-small embedding model offers an enhanced context window of 8,000 tokens and significantly improves user experience and model capabilities.") | Text | 8,000 tokens |
| [Salesforce Embedding V3 Small](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_sfr_v3_small.htm&release=264.0.0&type=5 "The SFR-v3 embedding model is a multilingual model with a context window of 8,192 tokens, which helps your search indexes keep more context from long documents.") | Text | 8,192 tokens |

## Supported Large Language Models

With LLM-based parsing and LLM-based Visual Data Preprocessing you can override the default GPT-4o model to use any supported LLM that best fits your business needs and your content. You can only select LLMs that are approved for use by your admin. If your admin turns off a model that is currently in use, your previously processed content remains accessible. Data 360 supports these Large Language Models (LLMs).

- Anthropic Claude Opus 4.6 Opus on Amazon
- Anthropic Claude Sonnect 4.6 on Amazon
- Google Gemini 3.5 Flash
- GPT 4.o Omni
- GPT 5.4

## Supported File Formats for Unstructured Data

Data 360 supports several file formats for unstructured data and search index configurations. See [Unstructured Data File Formats and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5&language=en_US) for details.

## Supported Operators

Enhance your search queries with pre-filtering fields. Use logical operators and manage case sensitivity for field names and values to ensure precise data retrieval.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82748e217">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82748e220">Supported Operators</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82748e217 ">Number and Percent</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d82748e220 "><a name="c360_a_search_index_reference__ul_wlt_q5b_xcc"><!-- --></a>
              <ul id="c360_a_search_index_reference__ul_wlt_q5b_xcc">
                <li>&lt;&nbsp; (Less than)</li>

                <li>&lt;= (Less than or equal to)</li>

                <li>=&nbsp; (Equal to)</li>

                <li>&gt; (Greater than)</li>

                <li>&gt;= (Greater than or equal to)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82748e217 ">Date and DateTime</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d82748e220 "><a name="c360_a_search_index_reference__ul_o5j_b3d_rdc"><!-- --></a>
              <ul id="c360_a_search_index_reference__ul_o5j_b3d_rdc">
                <li>&lt;&nbsp; (Less than)</li>

                <li>&lt;= (Less than or equal to)</li>

                <li>=&nbsp; (Equal to)</li>

                <li>&gt; (Greater than)</li>

                <li>&gt;= (Greater than or equal to)</li>

              </ul>
              <p>Examples:</p><a name="c360_a_search_index_reference__ul_xlt_q5b_xcc"><!-- --></a>
              <ul id="c360_a_search_index_reference__ul_xlt_q5b_xcc">
                <li>DateTimeField=''2024-05-21T00:00:00.000Z''</li>

                <li>DateField=''2024-05-21''</li>

              </ul>
              <p style="margin-bottom:0;">Timezone can be any standard timezone, such as UTC, PST, or EST, or it can be an
                offset, such as +05:30 or -08:00. If you specify no timezone, the system assumes
                UTC.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82748e217 ">Text, URL, Email, and Phone</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d82748e220 "><a name="c360_a_search_index_reference__ul_ylt_q5b_xcc"><!-- --></a>
              <ul id="c360_a_search_index_reference__ul_ylt_q5b_xcc">
                <li>=&nbsp; (Equal to)</li>

                <li>!= (Not Equal to)</li>

                <li>in (‘option1’, ‘option2’, ‘option3’) -&gt; To match any of the listed options.
                  A maximum of 10 options can be provided.</li>

                <li>not in (‘option1’, ‘option2’, ‘option3’) -&gt; To match none of the listed
                  options. A maximum of 10 options can be provided.</li>

                <li>LIKE (example: LIKE ‘d/%’)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82748e217 ">Boolean</td>

            <td data-label="Supported Operators" class="slds-cell-wrap" style="vertical-align:top;" headers="d82748e220 ">
              <p>= (Equal to)</p>
              <p style="margin-bottom:0;">Example: <code>&lt;BooleanField&gt;=true</code></p>
            </td>

          </tr>
        </tbody>
      </table>

## Search Index Considerations

Note these limitations when working with search indexes.

- Search index supports only UTF-8 encoding. Multilingual content must use UTF-8 encoding.
- Search indexes are not supported in Developer Edition orgs if namespaces are enabled in those orgs.
- If you’re creating a search index for unstructured data that you’ve connected from an external blob store to Data 360, ensure that you have set up a file notification pipeline on your blob store.
- A DMO that has mappings from one or more external DLOs can only be used as the data source if caching is enabled for all those external DLOs. For more information see, [Caching in Data Federation.](https://help.salesforce.com/s/articleView?id=data.c360_a_accelerated_data_lake_objects.htm&type=5&language=en_US)
- Search Indexes don't support date and datetime fields for chunking. Only Text data type fields are available for chunking data.
- Modifying data space filters on a Data Lake Object (DLO) after creating a search index on the associated Data Model Object (DMO) doesn't automatically update the search index. The index keeps data indexed under the old filter criteria, even if that data no longer qualifies. Only new or modified records that the system processes after the filter change reflect the updated criteria. To make sure that your search index accurately reflects the current data space filters, rebuild the index. To reprocess all records with the updated filter criteria, from the search index detail page, click Rebuild.
- Civilian Government Cloud environments support enriched indexes, but defense Government Cloud environments don't.

- **[Search Index Types in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_types.htm&release=264.0.0&type=5)**  
    Understand the differences in how search index types are managed in Data 360.
- **[SFR-v2-small Embedding Model Reference](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_sfr_v2_small.htm&release=264.0.0&type=5)**  
    The SFR-v2-small embedding model offers an enhanced context window of 8,000 tokens and significantly improves user experience and model capabilities.
- **[SFR-v3 Embedding Model Reference](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_sfr_v3_small.htm&release=264.0.0&type=5)**  
    The SFR-v3 embedding model is a multilingual model with a context window of 8,192 tokens, which helps your search indexes keep more context from long documents.