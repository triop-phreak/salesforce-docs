---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a93c652e2bae818d3efe7202be5133c5b2be27ac35fbef5b620517826b74d1e
title: Monitor Data Pipeline Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_pipeline_metadata_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipeline_metadata_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c257fc1b9839ebeb395e4c345ad88673645f8c19069bae6c421ae237ce933d33
description: Identify pipelines that need attention, investigate failed runs, and determine whether to reprocess or retransform data.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Monitor Data Pipeline Health

Identify pipelines that need attention, investigate failed runs, and determine whether to reprocess or retransform data.

### Required Editions

The Data Pipelines list provides an overview of each pipeline’s availability and recent run activity. A pipeline can be Active and still have failed runs. Active means that the pipeline is available to run, not that every run succeeded.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4907e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4907e67 ">To monitor data pipeline health</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4907e67 ">Marketing Intelligence Data Specialist</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Intelligence, on the Data Management tab, select **Data Pipelines**.
2. Find the pipeline and review these columns:
    
    - **Last Run Status**: If the status is Failed, the latest run failed.
    - **Last 30 Runs**: If the value isn’t 100%, at least one of the last 30 runs failed.
3. If Last 30 Runs isn’t 100%, click **View Failures** to review the failed runs and their date ranges.
4. To retry a failed run, find the run and then click **Reprocess**.
5. To review the pipeline’s complete run history, click the pipeline name.
6. On the **Details** tab, review the pipeline information. Expand **Data Pipeline Entities** to review **Status**, **Last Refreshed**, and **Rows Processed** for each entity.
7. Select the **Process Log** tab. Expand a run to review its data streams and transforms, start and end dates, **Status**, **Run Type**, last refreshed date, and rows added.
    
    The Process Log includes scheduled runs and manual reprocesses.
8. For a failed run, hover over the failure indicator to check for an error message.
    
    Error details aren’t available for every failure.

Reprocess or Retransform Data   
|   | **Reprocess** | **Retransform** |
| --- | --- | --- |
| Use when | A run failed or source data is missing. | You changed mappings or calculated fields, or mapped custom fields. |
| What it does | Retrieves data from the provider and processes it through the pipeline. | Applies the current mappings and transformations to previously extracted data. |
| Retrieves data from the provider | Yes | No |
| How to run it | For one of the last 30 runs, click **View Failures**, find the run, and click **Reprocess**. For a longer gap, open the pipeline, click **Reprocess**, and select a date range of up to one year. | Open the pipeline and click **Retransform**. |

Mapping changes apply automatically only to data processed after the change. To apply the changes to previously processed data, run **Retransform**.

Before retransforming data, review the mappings on the **Data Sets** tab. For mapping validation errors during setup, see [Troubleshooting Mapping Errors](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_troubleshooting_mapping.htm&release=264.0.0&type=5 "TotalConnect automatically validates your data mapping to meet system requirements during ingestion. These validations detect errors like missing templates, mismatched data types, or unmapped primary keys and provide guidance for resolution. Improving data accuracy enhances analysis and reporting quality.").

#### See Also

- [Connection Management in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_connection_management.htm&release=264.0.0&type=5 "Monitor and manage your Marketing Intelligence data source connections from a single, centralized location.")