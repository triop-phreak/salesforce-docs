---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb4b3093ff9afeee78dff08f58a38d5ac8ae95b06fa4d4492297dca10a0a7013
title: Manage Dashboard Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_manage_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7588a022b4a989aa3775b84b370e6e745a6bf823d0e6f5f1ae35806132069a1
description: Organize a dashboard into multiple views, each a separate page of widgets, and share a view with others in the team.
products:
  - Data 360
release: "264"
---
# Manage Dashboard Views

Organize a dashboard into multiple views, each a separate page of widgets, and share a view with others in the team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12779e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12779e55 ">To manage dashboard views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12779e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.").

A view is a separate page of widgets within a single dashboard. A dashboard can contain several views, and each view displays its own set of widgets, so you can present different data on each page without creating a separate dashboard for each one. Every dashboard starts with a single view, and you add more views as you need them.

Use multiple views to show the most relevant data for each audience or use case. For example, keep an executive summary of high-level KPIs in one view and detailed operational metrics in another, so each viewer sees the page that fits their needs. All views belong to the same dashboard and draw on its data sources; you switch between them from the view dropdown list, which lists every saved view.

Export a view to PDF to share it offline.

## Create a View

1. On the Dashboard page, click **View**.
2. Select **New view**.
3. Add widgets to build out the view. See [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.").
4. Optionally, rename the view when you finish building it. See [Rename a View](#pi_monitor_manage_views_rename).

Create as many views as you want, and switch between them at any time from the **View** dropdown list.

## Duplicate a View

Copy an existing dashboard view to use as a starting point for a new one.

1. On the Dashboard page, click **View**.
2. From the **View** dropdown list, select **Duplicate**.
3. Optionally, rename the view when you finish building it. See [Rename a View](#pi_monitor_manage_views_rename).

Create as many views as you want, and switch between them at any time from the **View** dropdown list.

## Rename a View

When you create a dashboard, its first view is saved with a default name. Rename the view to give it a more descriptive title.

1. In edit mode, click the view name.
2. Type the new name, then click outside the field. Apromore saves the renamed view automatically.

## Delete a View

1. Click the **View** dropdown list to show your saved views.
2. Click the **Delete** icon next to the view that you want to remove.

## Export a View

1. Open the view to export.
2. Click the **Download** icon and select **PDF**.
    
    Apromore exports the entire view as a PDF.

#### See Also

- [Manage a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_dashboard.htm&release=264.0.0&type=5 "After you build a dashboard, manage its data sources, share it with your team, and duplicate or delete a dashboard you no longer need.")