---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1ec16b26d4f458b260a1cbf6eb3a3ca3197dd97491f93fa196a806df194a0c2
title: Create a Search Index Configuration from a Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_create_index_config_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_index_config_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 219829038cbb1c526f56b1e7ec7b34959e27e6cc60bb935732807a0fc663340f
description: After you have deployed your data kit in Data 360, you can create a new search index configuration from a index it contains.
products:
  - Data 360
release: "264"
---
# Create a Search Index Configuration from a Data Kit

After you have deployed your data kit in Data 360, you can create a new search index configuration from a index it contains.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d205792e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205792e49 ">To create a search index configuration:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205792e49 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>
          </tr>
        </tbody>
      </table>

If the Object API name referenced in the data kit is available in the org where you create the search index, that object is automatically selected. If there’s no match for that Object API name, no object is selected. You can change this selection and choose a different object.

1. From App Launcher, select **Data Cloud**.
2. Click **Search Index** > **New**.
3. Click **Data Kit Setup**.
4. Select a search index from your data kit.
5. On the Select Source DMO page, select a data space and an object.
    
    A search index configuration is created for each object that you select. You can’t select an object that has mappings from one or more external data lake objects.
6. Click **Next**.
7. If your search index is on a DMO, on the Chunking page, select fields to chunk and the chunking strategy.
    1. To add or remove fields, click **Manage Fields** and save your work.
    2. (Optional) Update the chunking strategy and modify the settings.
    3. Click **Next**.
8. If your search index is on a UDMO, on the Chunking page, add a file extension or set a chunking strategy based on the file type.
    1. To add a file extension for a new file type, click **Add File Extension**.
    2. (Optional) Update the chunking strategy and modify the settings for an existing file type.
    3. Click **Next**.
9. On the Vectorization page, from the dropdown list, select an embedding model and then click **Next**.
    
    The model determines how Data 360 measures your unstructured data objects for semantic relevance when building search results.
10. Click **Next**.
11. On the Fields for Filtering page, optionally add fields from the source object or related objects to provide more ways to filter a search. You can select up to ten filter fields.
    
    Data 360 picks up the pre-filter fields when you generate vector embeddings. If you change the values in those pre-filter fields, Data 360 picks them up when you generate or refresh those vector embeddings. The cardinality of object relationship between the source object and the related object must be either 1:1 or N:1.
    
    For example, if the indexed unstructured data includes case conversation transcripts, filtering on the Status field in the Case object can improve the relevance of semantic search results when searching the conversation transcripts.
12. Click **Next**.
13. Review the configuration and the target data model objects, and click **Save.**