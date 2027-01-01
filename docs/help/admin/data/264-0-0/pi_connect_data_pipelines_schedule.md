---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b368c3214ec3a22e5d130c53e346bb92effa071a935b9180c64c8fd57086fb5
title: Schedule a Data Pipeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_data_pipelines_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c397b31ae09013ad87fc80ad03b14df43d83a100fea79abec6bb8e2271453ac6
description: Set how often a data pipeline runs. The schedule controls when the pipeline runs and how each run updates your event log.
products:
  - Data 360
release: "264"
---
# Schedule a Data Pipeline

Set how often a data pipeline runs. The schedule controls when the pipeline runs and how each run updates your event log.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25594e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25594e55 ">To schedule a data pipeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25594e55 ">Edit data pipelines permission</td>

          </tr>
        </tbody>
      </table>

Build a pipeline before you schedule it. See [Create a Data Pipeline](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_create.htm&release=264.0.0&type=5 "Build a data pipeline by using a block-based builder. You extract data from sources, shape it by using component blocks, and format it into an event log by using a process log block.").

1. In the pipeline, click **Schedule pipeline** in the top right toolbar.
    
    The Schedule data pipeline window opens.
2. Click **Calendar** to set a start time.
3. For **Frequency**, select how often the pipeline runs.
4. Select a strategy for the load operation.
    
    - **Overwrite existing rows on every run**. This option replaces the existing log each time the pipeline runs.
5. Enter a log name, specify its path, and then click **Create pipeline**.

The pipeline runs on the schedule you set, and appears on the Manage pipelines page. To manage a scheduled pipeline, see [Manage Data Pipelines](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_manage.htm&release=264.0.0&type=5 "Monitor and maintain your pipelines from the Pipelines page. Check each pipeline's schedule, investigate failed runs, and manually run, edit, or delete pipelines.").