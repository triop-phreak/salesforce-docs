---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37c6ae3b1a926ca6093eb1ace2c418fadf23e82602643e33f0dee868b29849c6
title: Manage Data Source Labels and Colors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_manage_dashboard_data_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_dashboard_data_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 350706b6d9a06c30ca200a4e248a90d0f0d5a31489c6976ffb32cd1cbe17510f
description: Rename a data source or change the color that represents it, either across every widget that uses it or for a single widget.
products:
  - Data 360
release: "264"
---
# Manage Data Source Labels and Colors

Rename a data source or change the color that represents it, either across every widget that uses it or for a single widget.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d24941e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24941e55 ">To manage data source labels and colors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24941e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard and add widgets to it. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.") and [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.").

Rename a data source or change the color that represents it across the dashboard's widgets. A global change updates the label or color for every widget that uses the data source. A widget-level change updates the label or color for the selected widget only.

For example, if two widgets both use the Procure-to-Pay data source, apply a global change to label every instance Procure-to-Pay v1 and show it in green across all widgets.

1. Change a label or color for every widget that uses the data source.
    1. In edit mode, click the **Info** icon in the top-right corner to open the settings panel, which lists the dashboard's data sources.
    2. Hover over the data source and click the **Edit** icon.
    3. Edit the **Label** text or select a new color, and under **Apply changes to** choose the scope of the change.
        
        - For a label, apply the change to new widgets that use the data source, or to all widgets, including existing ones.
        - For a color, apply the change to **New data sources** or to **All data sources**.
    4. Click **Apply**.
        
        The affected widgets update with the new label and color.
2. Change a label or color for a single widget.
    
    A widget-level change affects only the selected widget and doesn't change the global label or color. For example, if a widget uses the Claims Management data source filtered to retain events in the Approval stage, relabel or recolor that widget's data source without affecting the other widgets.
    
    1. Click the widget and open the **Source** tab.
    2. To rename the data source, click in the **Label** field and edit the text. To recolor it, click the **Color** icon next to the data source label and select a color.
        
        The widget updates immediately to reflect the change.

#### See Also

- [Manage a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_dashboard.htm&release=264.0.0&type=5 "After you build a dashboard, manage its data sources, share it with your team, and duplicate or delete a dashboard you no longer need.")