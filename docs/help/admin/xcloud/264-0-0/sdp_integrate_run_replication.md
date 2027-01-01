---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38d3ed4e7b5f903d45f7cd6005bc724eb6d4f27d1b7fe6367ba4c5ba9ce37906
title: Run Data Sync Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_run_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_run_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc5d104fb7472c1e93886b67f8dc4e0b97d971a71a7c0917ecdb6b0007be9a5a
description: Run data sync manually the first time to make the data available in Salesforce Data Pipelines to build recipes. Schedule subsequent syncs to regularly update the data.
products:
  - Cross Cloud
release: "264"
---
# Run Data Sync Manually

Run data sync manually the first time to make the data available in Salesforce Data Pipelines to build recipes. Schedule subsequent syncs to regularly update the data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19944e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19944e49 ">To run sync:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19944e49 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note Data sync jobs don’t count towards your daily recipe run limit.

1. In data manager, click the **Connections** tab to display the list of objects enabled for sync grouped by connection.
2. To show and hide the list of objects, click the connection name.
3. To run sync for all objects in a connection, click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) to the right of the connection name, and select **Run Now**. The connection is queued to sync.
4. To run sync for a single remote object, click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) to the right of the object name, and select **Run Data Sync**.
5. To run sync for a single local Salesforce object, first select the connection mode you want to use. Click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) to the right of the local object name, and select **Edit Connection Mode**.
6. Choose from the following:
    - **Incremental Sync** updates only rows that changed since the last sync. It’s the fastest option.
    - **Periodic Full Sync** updates rows incrementally and periodically overwrites all rows with records in the Salesforce object.
    - **Full Sync** updates all rows with records in the Salesforce object.
7. Click **Save**.
8. Click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) again, and select **Run Data Sync**. Use the Jobs Monitor tab of Data Manager to see the status of your sync.

When reviewing the results of an incremental sync job in Job Manager, the Rows in and Rows out values represent the total number of rows across all syncs.