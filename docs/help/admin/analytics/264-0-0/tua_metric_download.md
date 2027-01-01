---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f99a3205c9f192fe782788da0f13cdfdaf7597cc268cce358c2e10f6bed23c14
title: Download a Metric Snapshot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c23f280561d7857204685f467808b9b431f965aa1ae83e9d039f47b3e79b864e
description: Download a snapshot image of a metric to a .png file. The snapshot is taken while running the item with your filters and the latest data.
products:
  - Tableau Next
release: "264"
---
# Download a Metric Snapshot

Download a snapshot image of a metric to a .png file. The snapshot is taken while running the item with your filters and the latest data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9773e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9773e56 ">To download metric images: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9773e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note The download service requires that the CRM Analytics for Slack app is enabled in Salesforce Setup. For more information, see [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&type=5&language=en_US).

1. Locate the metric that you want to capture.
2. From the dropdown menu on the metric, select **Download Image**.

The .png file is added to your Downloads folder.