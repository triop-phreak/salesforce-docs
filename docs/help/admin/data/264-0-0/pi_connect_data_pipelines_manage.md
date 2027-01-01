---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab00c314b3384ecdb2df9be65aba7c747da16a175aa8e0b876e35d0519d547b6
title: Manage Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_data_pipelines_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbe1b0ecc9a144f9159a5c2fc6aaf0ebf6c992f58cd2ddffc0428d8c66476b0c
description: Monitor and maintain your pipelines from the Pipelines page. Check each pipeline's schedule, investigate failed runs, and manually run, edit, or delete pipelines.
products:
  - Data 360
release: "264"
---
# Manage Data Pipelines

Monitor and maintain your pipelines from the Pipelines page. Check each pipeline's schedule, investigate failed runs, and manually run, edit, or delete pipelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3716e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3716e55 ">To view a data pipeline or a pipeline schedule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3716e55 ">View data pipelines permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3716e55 ">To edit a data pipeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3716e55 ">Edit data pipelines permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Pipelines that Apromore creates automatically for Flow execution data ingestion are headless. They don't appear on the Manage pipelines page, and you don't run, edit, or delete them here. To pause one, disable ingestion for the flow in Flow. See Connect Flow.

1. In the Apromore Portal, click **Pipelines**.
2. On the **Data pipelines** page, to run a pipeline immediately, select the pipeline, and click **Play**.
3. To edit a pipeline, click **Edit**, and then make the required changes.
4. To view run history, click **Info**. A side panel opens with executions and pipeline details.
5. To delete a pipeline, click **Delete**.
6. To load the latest information, click **Refresh**.