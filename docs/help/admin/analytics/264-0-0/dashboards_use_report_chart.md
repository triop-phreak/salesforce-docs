---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c56599738b83c22563dfddc9115772edd47189be10453bec456dc36cc729576
title: Use Source Report Charts in Dashboard Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_use_report_chart.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_use_report_chart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f1479a7c181010d99a3412913a2916ba205df26579a483ca2dcee15950af98c
description: You’ve already charted data just the way you like in a report. Instead of re-creating the chart, use it in a dashboard widget.
products:
  - Cross Cloud
release: "264"
---
# Use Source Report Charts in Dashboard Widgets

You’ve already charted data just the way you like in a report. Instead of re-creating the chart, use it in a dashboard widget.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d44582e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">To create dashboards:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">Run Reports AND Create and Customize Dashboards</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">To edit and delete dashboards that you created:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">Run Reports AND Create and Customize Dashboards</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">To edit and delete dashboards that you created in public folders:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">Edit My Dashboards</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">To edit and delete dashboards that you didn’t create in public folders:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">Manage Dashboards in Public Folders</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">To create, edit, and delete dynamic dashboards:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44582e56 ">Manage Dynamic Dashboards</td>
          </tr>
        </tbody>
      </table>

1. Create or edit a dashboard.
2. Click **\+ Widget** and select **Chart or Table**, or edit an existing one by clicking ![the pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_pencil.png) on the widget.
3. From the Add Component or Edit Component menu, select **Use chart settings from report**.

The dashboard widget displays the source report chart. To customize the chart, deselect **Use chart settings from report** or edit the report chart.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Dashboard charts and report charts have certain differences. For example, report charts display more data points than dashboard charts. Dashboard charts are still subject to dashboard-specific limitations even when using chart settings from a source report.