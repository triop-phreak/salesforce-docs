---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bceedd9a5747170b845984a82afbaeb7fea5b8953a3c50af2b443c5829ba1e23
title: Adding Dashboard Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_add_widgets.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 085b3757a48d761645fe60acf01785ef594a8a4a2f9df4863793e774b3ed5ea0
description: Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.
products:
  - Data 360
release: "264"
---
# Adding Dashboard Widgets

Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.

You add widgets to a dashboard in edit mode, after you create the dashboard. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor."). Each widget has a widget type and a data source, can reference up to five event logs, and can share a dashboard with widgets that draw on different logs. Changes to a dashboard save automatically. A data source connects a widget to the data it shows. Tile, chart, and table widgets are data driven and require a data source; shortcut and text widgets don't use one.

## Widget Types

- [Add a Tile Widget](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_tile.htm&release=264.0.0&type=5 "A tile widget shows a single value on a dashboard. Choose a log data to display a computed statistic from an event log, KPIs & Metrics to show a named KPI or metric, or metadata to show a workspace count.")—shows a single value. Data source types:
    - **Log data**—a statistic computed from an event log, such as activity instances, cases, case variants, variability ratio, or log timeframe.
    - **KPIs & Metrics**—a named KPI or metric defined in the KPIs & Metrics page.
    - **Metadata**—a single count from your workspace metadata, such as the number of process views or users.
- [Add a Chart Widget](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_chart.htm&release=264.0.0&type=5 "A chart widget visualizes trends and distributions. Choose Log data to chart statistics from an event log, or choose KPIs & Metrics to chart named KPIs or metrics.")—visualizes trends and distributions. Data source types:
    - **Log data**—charts log statistics such as performance trends, case analysis, or work in progress.
    - **KPIs & Metrics**—charts named KPIs or metrics defined in the KPIs & Metrics page.
- [Add a Table Widget](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_table.htm&release=264.0.0&type=5 "A table widget displays records in tabular form. Choose Log data to list cases, variants, or attribute statistics from an event log, KPIs & Metrics to list named KPIs or metrics, or Metadata to list workspace items such as process views.")—displays records in tabular form. Data source types:
    - **Log data**—lists cases, case variants, case attributes, or event attributes from an event log.
    - **KPIs & Metrics**—lists named KPIs and metrics defined in the KPIs & Metrics page.
    - **Metadata**—lists your process views and their details.
- [Add an Image Widget](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_image.htm&release=264.0.0&type=5 "Add an image widget to show logos, diagrams, or other visual assets directly on your dashboard.")—shows a logo, diagram, or other visual asset that you upload from your computer. An image widget doesn't use a data source.
- [Add a Shortcut or Link Widget](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_shortcut.htm&release=264.0.0&type=5 "A shortcut or link widget points to related content inside or outside Apromore, so viewers can jump from the dashboard to a related dashboard, model, log, folder, or webpage.")—links to another dashboard, a BPMN model, a process log, a folder, or an external URL.
- [Add a Text Widget](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_text.htm&release=264.0.0&type=5 "A text widget annotates the dashboard with formatted text, images, and links, so you can add context, headings, and guidance next to your data.")—displays formatted text, images, and hyperlinks for context and annotation.

#### See Also

- [Manage Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_widgets.htm&release=264.0.0&type=5 "Adjust the widgets on a dashboard that you've built—rearrange and resize them on the grid, and duplicate, move, or delete individual widgets.")
- [Filter a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_filter_dashboard.htm&release=264.0.0&type=5 "Focus a dashboard on the cases that matter by applying filters to its widgets or quick filters while you view it.")
- [Manage a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_dashboard.htm&release=264.0.0&type=5 "After you build a dashboard, manage its data sources, share it with your team, and duplicate or delete a dashboard you no longer need.")