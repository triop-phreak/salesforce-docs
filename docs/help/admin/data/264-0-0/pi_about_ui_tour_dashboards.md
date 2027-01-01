---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2aff426b1a3d7df549f86b5c80f9ba3df171b74441258bf6ca53ef4470c07f3
title: Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_ui_tour_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_ui_tour_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8ba0e3b53a979136f3a17314d15470ac546bd323096d605427a02e83af6c81c
description: Dashboards give you a real-time view of your process performance. Use them to monitor KPIs, track trends over time, compare process variants, and share insights with your team.
products:
  - Data 360
release: "264"
---
# Dashboards

Dashboards give you a real-time view of your process performance. Use them to monitor KPIs, track trends over time, compare process variants, and share insights with your team.

## Dashboard Home

The Dashboards page in the Portal lists all your dashboards. You can create a dashboard, or open an existing one. Once inside a dashboard, you can set it as your landing page and open it automatically each time you log in.

When you select a dashboard, a contextual toolbar shows the available actions: share, view, edit, rename, and delete. ![Dashboards page showing a list of dashboards with a toolbar of actions and an Add dashboard button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/dashboard_home.png)

## Dashboard Editor

![Claims Management Dashboard with a Cases tile, a Cases table, and a bar chart of activity instances over time.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/dashboard_view.png)

The Dashboard Editor is where you build and manage a dashboard. The toolbar gives you these controls.

- Set as home—sets the dashboard as your landing page, which opens automatically each time you log in. When the dashboard is already your landing page, this control changes to Remove from home.
- Share—opens the sharing options. Share a dashboard directly with specific users and assign them Viewer, Editor, or Owner permissions.
- Filters—opens the filter controls for the dashboard. Dashboards support two levels of filtering.
    - Widget-level filters—apply a filter to a single widget without affecting the rest of the dashboard.
    - Data source-level filters—apply a filter to all widgets that use the same event log as their data source.You can also apply quick filters in view mode to focus the dashboard temporarily on a subset of cases.
- Settings—opens the dashboard settings. This control is available in edit mode.
- View and Edit—switch between view mode and edit mode. In view mode, the Edit button opens the dashboard for editing if you have edit permission. In edit mode, the View button returns to view mode. Edit mode is where you add and arrange widgets.
- View name—shows the name of the current view, which you can edit to rename the view. A dashboard can contain more than one view, each with its own name.
- Add widget—adds a widget to the grid.

## Widgets

Dashboards consist of widgets. Each widget displays a different type of process data and connects to any event log in your workspace. You can resize and rearrange widgets by dragging them in the grid, and each widget saves automatically as you make changes.

Dashboards support these types of widgets.

- **Tile**—shows a single KPI, metric, or value. Tile types include:
    - **Log data**—Displays measures that describe the whole log, such as activity instances, cases, case variants, variability ratio, and log timeframe. Choose this type to see overall process volume and scope.
    - **KPI & Metrics**—Shows a named KPI or metric calculated automatically from the log.
    - **Metadata**—Shows a single count from your workspace metadata, such as the number of process views or users.
- **Chart**—Visualizes trends and distributions. Chart types include:
    - **Log data**—Shows log data in a chart form.
    - **KPI & Metrics**—Shows a named KPI or metric from the KPIs & Metrics calculated automatically from the log.
- **Table**—Displays cases, case variants, case attributes, event attributes, KPIs and metrics, or workspace metadata in tabular form. Table types include:
    - **Log data**—Displays measures that describe the whole log, such as activity instances, cases, case variants, variability ratio, and log timeframe. Choose this type to view overall process volume and scope.
    - **KPI & Metrics**—Lists named KPIs and metrics calculated automatically from the log.
    - **Metadata**—Lists your process views with their details.
- **Shortcut/Link**—Links to another dashboard, a BPMN model, a process log, a folder, or an external URL.
- **Text**—Displays formatted text, images, and hyperlinks for context and annotation.
- **Image**—adds a picture, such as a logo or diagram, to the dashboard to give context next to your metrics and KPIs.

## Data Sources

Each widget connects to a data source—an event log in your workspace. Different widgets in the same dashboard can draw from different event logs, so you can monitor multiple processes in a single view. Log-based chart widgets support up to five connected logs, while other log-based widgets support only one log.

When you add a widget, select the data source from your home folder, from logs already used in the dashboard, from recently opened logs, or from your starred logs. You can also rename data source labels and assign colors to make multi-log dashboards easier to read.

## Filters

Dashboards support two levels of filtering.

- **Widget-level filters**—apply a filter to a single widget without affecting the rest of the dashboard.
- **Data source-level filters**—apply a filter to all widgets that use the same event log as their data source.

You can also apply quick filters in view mode to focus the dashboard temporarily on a subset of cases. Quick filters encode in the dashboard URL so you can share the filtered view with others.

## Sharing

Copy and share the dashboard URL with other users in your tenancy. Anyone with access can view the dashboard after authentication. You can also share a dashboard directly with specific users and assign them Viewer, Editor, or Owner permissions.

## Synchronization with Process Discoverer

Dashboards synchronize with Process discoverer in a parent-child relationship. When you open a dashboard from Process discoverer—or vice versa—the filters applied in one tab automatically propagate to the other. Move between high-level performance monitoring and detailed process investigation without reapplying filters.