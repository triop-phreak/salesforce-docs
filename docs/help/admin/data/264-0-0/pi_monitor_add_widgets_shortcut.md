---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6333b394f592bd007345c2dce1e4494834ea3968075c55398f94ee1692d34ed5
title: Add a Shortcut or Link Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_add_widgets_shortcut.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_shortcut.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 519a767d9dc24f5be0d45e89700c565f53e32c0204eae8184fc361363491a14f
description: A shortcut or link widget points to related content inside or outside Apromore, so viewers can jump from the dashboard to a related dashboard, model, log, folder, or webpage.
products:
  - Data 360
release: "264"
---
# Add a Shortcut or Link Widget

A shortcut or link widget points to related content inside or outside Apromore, so viewers can jump from the dashboard to a related dashboard, model, log, folder, or webpage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26410e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26410e58 ">To add a shortcut or link widget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26410e58 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard and open it in edit mode. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.").

A shortcut or link widget doesn't use a data source.

1. Click **Add widget** and select **Shortcut/Link**.
2. On the **Internal shortcut** tab, which is selected by default, use the **Asset** dropdown list to specify the type of internal shortcut to display. Link to another dashboard, a BPMN model, a process log, or a folder. For a folder, click **Browse folders** and select the required file. Add a description if you want.
3. For an external destination, select the **External link** tab and enter the URL, a title, and an optional description.
4. Use the **Design** tab to set the background, border, and icon colors.

![Link a Summary Dashboard to Its Detailed Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Link a Summary Dashboard to Its Detailed Dashboard

Suppose your leadership dashboard shows high-level KPIs, and a separate dashboard holds the detailed case tables that analysts use. To connect them, open the leadership dashboard in edit mode, click **Add widget**, and select **Shortcut/Link**. On the **Internal shortcut** tab, set **Asset** to the detailed dashboard. Now a viewer reviewing the KPIs can click the shortcut to open the detailed analysis in one step, instead of searching for it in the workspace.