---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 240ba7900159e62a61b69954c7edda5446ebe7170fd6329800fab160bedf2566
title: View Search Index Status and Process History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_view_search_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_view_search_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ca713fe1b9fedbf70dcad9c096982254a040d7670ce85758d03ff20b3f09503
description: View details of search index configurations from the Search Index list view and the object record view to monitor the indexing process.
products:
  - Data 360
release: "264"
---
# View Search Index Status and Process History

View details of search index configurations from the Search Index list view and the object record view to monitor the indexing process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d118153e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e61 ">To view a search index configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e61 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

**Search Index Processing:** Create search indexes on data model objects (DMOs) or unstructured data model objects (UDMOs) by using the easy setup or advanced setup. Data 360 automatically processes changes in the source DMO or UDMO and incrementally updates the search index. The data stream settings and refresh modes determine the schedule of updates to the source DMO or UDMO. With all refresh modes, including the full refresh mode, the search index processes only changed records. The changes include any update to the source record, not just the fields used for indexing. When you delete a record from the source object, incremental processing deletes all information derived from that record, such as transcripts, chunks, and vector embeddings.

## Search Index Status States

During creation and processing, a search index has these statuses.

![A system diagram showing statuses of a search index, transitioning from Submitted to In-Progress, and then to Ready or Failed, with a step for incremental processing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_search_index_status.png)

 
| Status | Definition |
| --- | --- |
| Submitted | A user created a search index via the UI or API. |
| In-progress | Data 360 is running an indexing job to process data from the source DMO/UDMO. |
| Ready | The search index is ready to use. The indexing job runs incrementally to process any changes in data from the source DMO/UDMO. |
| Failed | Data 360 encountered failures while processing data from the source DMO/UDMO. |

## Search Index Process History

The Process History tab tracks metrics for search index jobs. Data 360 retains metrics for up to 1,000 recent jobs. Metrics become available only after a job completes.

For large datasets, Data 360 splits the work into multiple concurrent jobs for faster processing. As each job completes, it progressively populates the search index. The **Process History** tab shows metrics separately for each individual job. The **Process History** tab captures these metrics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d118153e226">Detail</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d118153e229">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Detail" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e226 ">Start Time</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e229 ">The timestamp when the job started.</td>

            </tr>
            <tr class="">
              <td data-label="Detail" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e226 ">End Time</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e229 ">The timestamp when the job ended.</td>

            </tr>
            <tr class="">
              <td data-label="Detail" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e226 ">Records Processed</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e229 ">The number of records processed from a DMO, or number of files processed from
                a UDMO. For search indexes that reference a file attachment UDMO, each file
                attachment is treated as a separate record.</td>

            </tr>
            <tr class="">
              <td data-label="Detail" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e226 ">Records Skipped</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e229 ">
                <p>The number of files or records skipped. For example, files are skipped for
                  these reasons: </p>
                <ul>
                  <li>the file type doesn't match the file type you configure in the search
                    index</li>

                  <li>authentication errors occur in the data source</li>

                  <li>the file size exceeds the limit</li>

                  <li>the file format isn't supported</li>

                </ul>
                <p style="margin-bottom:0;">All files that are skipped are reported both as processed records and
                  skipped records. To see why a file or record was skipped, review the search
                  index's problem records DLO.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Detail" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e226 ">Size Processed</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e229 ">
                <p>The size, in bytes, of the content processed by the index refresh job.</p>
                <p>This metric doesn't report: 1) files that are skipped if you don’t select the
                  file type in the search index or 2) files that are skipped due to a system
                  error.</p>
                <p style="margin-bottom:0;">Note: This metric doesn't always match what is reported to Digital Wallet for
                  billing. For the size to be reported to Digital Wallet, records and files must
                  be successfully processed.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Detail" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e226 ">Chunks Created</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e229 ">The number of chunks created. If the job fails, this metric reports
                0.</td>

            </tr>
            <tr class="">
              <td data-label="Detail" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e226 ">Chunks Deleted</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e229 ">The number of chunks removed. If the job fails, this metric reports
                0.</td>

            </tr>
            <tr class="">
              <td data-label="Detail" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e226 ">Job Status</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d118153e229 ">
                <p>The status of the job run.</p>
                <ul>
                  <li>SUCCEEDED: The search index job completed successfully.</li>

                  <li>FAILED: The search index job failed.</li>

                </ul>
                <p>When you rebuild a search index, Job Status also shows these statuses.</p>
                <ul>
                  <li>INCREMENTAL_PAUSED: Incremental updates to the search index are paused.</li>

                  <li>REBUILD_STARTED: The rebuild of the search index started.</li>

                  <li>REBUILD_SUCCEEDED: The rebuild of the search index completed
                    successfully.</li>

                  <li>REBUILD_FAILED: The rebuild of the search index failed.</li>

                  <li>INCREMENTAL_RESUMED: Incremental updates to the search index resumed.</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

## View a Search Index

1. From App Launcher, select **Data Cloud**.
2. Click **Search Index**.
3. From the list of search index configurations, click a search index and select **Process History**.
    
    View details to understand the search index processing history.