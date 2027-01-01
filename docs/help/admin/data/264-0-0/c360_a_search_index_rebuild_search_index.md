---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c335cd063dad7260d535cc339c6f61aefa1b089b17e82c29dec6d91348493ac
title: Rebuild a Search Index Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_rebuild_search_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_rebuild_search_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 994233c4916ad33bf26cea564559268ac9e2806ca461bd95e5aa1d4695e358b9
description: If a Data 360 search index doesn't process properly, you can trigger a full rebuild of the index from the list page or the object record view.
products:
  - Data 360
release: "264"
---
# Rebuild a Search Index Configuration

If a Data 360 search index doesn't process properly, you can trigger a full rebuild of the index from the list page or the object record view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d38669e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38669e64 ">To rebuild a search index configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38669e64 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The volume of data determines the time that it takes to rebuild a search index. The rebuild time can differ from the initial build because the amount of data in the data model object may have changed. This action reprocesses all data in the search index and can potentially consume a significant number of credits. Search indexes update continuously, so you don't have to rebuild them manually. If Data 360 doesn't process new content automatically, contact Salesforce Customer Support before rebuilding.

1. From app Launcher, select **Data Cloud**.
2. Click the search index configuration that you want to rebuild.
3. On the details page, select **Rebuild**.
    
    The rebuild process happens in the background. You can continue to query the search index during this time without any interruptions. After a new version of the index is successfully built, the current version of the index is seamlessly replaced. During the rebuild, the **Process History** tab shows the rebuild status. See [View Search Index Status and Process History](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_view_search_index.htm&release=264.0.0&type=5 "View details of search index configurations from the Search Index list view and the object record view to monitor the indexing process.") for an explanation of statuses.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note
    
    The Rebuild action isn't available for search indexes created by Agentforce Data Library (ADL) for file uploads. It's available only for search indexes created by Agentforce Data Library (ADL) for knowledge articles.

On the search index details page, open **Process History** and review the Job Status column. After you click **Rebuild**, Job Status shows INCREMENTAL\_PAUSED when incremental indexing pauses, and REBUILD\_STARTED when the full rebuild begins.

When reprocessing finishes, Job Status shows SUCCEEDED, including record and chunk counts, and then REBUILD\_SUCCEEDED. Incremental updates then resume, and Job Status shows INCREMENTAL\_RESUMED.

A rebuild is in progress when REBUILD\_STARTED appears and REBUILD\_SUCCEEDED hasn't appeared yet.

If the rebuild fails, Job Status shows REBUILD\_FAILED, and the process ends. REBUILD\_SUCCEEDED and INCREMENTAL\_RESUMED aren't shown.