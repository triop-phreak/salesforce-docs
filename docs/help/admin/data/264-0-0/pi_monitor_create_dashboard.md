---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ad3d994dbcdd6d27bc22e6777c750037402d356351ef14baaeb934c4699fc74
title: Create a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_create_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c09e03c4c2110d205462458b3e42334e4be3a578578371b7411307aca739b11
description: A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.
products:
  - Data 360
release: "264"
---
# Create a Dashboard

A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d27351e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27351e55 ">To create a dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27351e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Apromore gives you two ways to create a dashboard. You start each method from the same place in the Portal. Open **Dashboards** and click **Add dashboard**.

- **From scratch**—start with an empty dashboard and add your own widgets.
- **From template**—start from the predefined Performance template, or from a template that you saved or uploaded.

![The Dashboards page in the Portal with the Add dashboard menu open. The menu lists From scratch, From KPIs & Metrics, and From template. The From template submenu shows the Upload template option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/add_dashboard_menu.png)

1. To create a dashboard from scratch, and configure your own widgets on an empty dashboard. Click **Add dashboard** and select **From scratch**.
    
    The New dashboard window opens.
2. Enter a name for the dashboard and optionally a description. Click **Create**.
    
    Apromore creates an empty dashboard and opens it in edit mode. The dashboard is a blank canvas organized into a grid of cells, with 12 cells per row. To preview the dashboard, click **View**; to return to editing, click **Edit**.
3. Click **Add widget**, select a widget type, and connect the widget to a data source.
    
    Every widget must be connected to a data source that determines the widget's value. Add tiles, charts, tables, and other widgets to display the measures you want to track. For the data source types and how to select a log, see [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.").

#### See Also

- [Create and Reuse Dashboard Templates](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard_template.htm&release=264.0.0&type=5 "Use a predefined template to get a one-click report on any dataset, or download a custom dashboard as a template to reuse it with other logs that have the same schema.")