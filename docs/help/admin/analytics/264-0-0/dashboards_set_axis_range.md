---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 449b55b2a177c9090952364d72a8094676df7b7442aaf66a221fb6cc5c2f974c
title: Set the Axis Range for a Dashboard Chart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_set_axis_range.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_set_axis_range.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b949b0555ccb139594c0572fa04325ed0097254d9ae5da03d120a4df789655ba
description: Choose the range of the x- and y-axes on dashboard charts, or let Salesforce automatically set them.
products:
  - Cross Cloud
release: "264"
---
# Set the Axis Range for a Dashboard Chart

Choose the range of the x- and y-axes on dashboard charts, or let Salesforce automatically set them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48808e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">To create dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">To edit and delete dashboards that you created:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">To edit and delete dashboards that you created in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">Edit My Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">To edit and delete dashboards that you didn’t create in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">Manage Dashboards in Public Folders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">To create, edit, and delete dynamic dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48808e62 ">Manage Dynamic Dashboards</td>

          </tr>
        </tbody>
      </table>

Some charts only let you customize the x- or y-axis. For example, horizontal bar charts only let you customize the range of the x-axis. You can only set custom ranges on axes that display a numeric field.

1. Edit or create a dashboard.
2. Edit a dashboard widget, or add one by clicking **\+ Widget**.
3. To set the axis range, from **X-Axis Range** or **Y-Axis Range**, select **Custom**. Then set a minimum range in **Min** and a maximum range in **Max**. To let Salesforce set the axis range for you, choose **Automatic**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note Optionally, set only a **Min** or a **Max** range and Salesforce chooses the corresponding range.
4. Click **Update**. (If you're adding a widget, click **Add**.)
5. Click **Save**.

The dashboard widget displays the data within the range you set.

![Edit Component window showing automatic and custom axis range settings for a dashboard widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dashboards_custom_range.png)