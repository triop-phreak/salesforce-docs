---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2e3756b3dc17f1d590fb23022dfa82184eef9933540e5f50025dfa3d9d8fb36
title: Process Discoverer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_ui_tour_process_discoverer.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_ui_tour_process_discoverer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7aa76eec6311c8d5b03c8d78e40ba7c4635879f3f3070905cd06cc78cb0810
description: Process discoverer is the main analysis environment in Apromore. It generates a visual process map from your event log data, showing the real sequence of activities, how often each path occurs, and where cases spend the most time.
products:
  - Data 360
release: "264"
---
# Process Discoverer

Process discoverer is the main analysis environment in Apromore. It generates a visual process map from your event log data, showing the real sequence of activities, how often each path occurs, and where cases spend the most time.

![The process discoverer UI](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/process_discoverer_new.png)

## (1) Toolbar

The toolbar provides access to the main controls.

- **Save** ![Save icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/save.png)—saves the current process view, including the active overlay, perspective, abstraction settings, and filters.
- **Download** ![Download icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/download.png)—exports the current process map as a PDF, PNG, or JSON file.
- **Layout** ![Layout icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/layout_general.png)—rearranges the nodes and arcs on the canvas by using an automatic layout algorithm.
- **Zoom in/Zoom out** ![Zoom in icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/zoom_in.png)/![Zoom out icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/zoom_out.png)—increases or decreases the zoom level of the canvas. You can also zoom by using **Ctrl + scroll wheel**.
- **Fit to screen** ![Fit to screen icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/zoom_to_fit.png)—resizes the process map to fit the canvas area.
- **Filter** ![Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/filter.png)—opens the Filter Log window, where you can apply case, event, performance, path, and rework filters to narrow your analysis.
- **Clear all filter criteria** ![Clear filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/clear_filter.png)—removes all active filters and restores the full event log.
- **Undo/Redo** ![Undo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_undo.png)/![Redo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_redo.png)—reverses or reapplies the last filter or view change.
- **Load view** ![Load view icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/pdview.png)—opens a saved process view for the current event log.
- **Launch dashboard** ![Dashboard icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/dashboard.png)—opens a dashboard associated with the current log.
- **Animate** ![Animate icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/animate.png)—shows cases as tokens flowing through the process in real time. Use it to identify bottlenecks and understand case timing visually.
- **Manage calendars** ![Calendars icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/calendars.png)—opens the calendar management window, where you can define working hours for roles used in simulations.
- **Manage cost centers** ![Cost center icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/cost_center.png)—opens the cost center management window, where you can assign hourly costs to roles.
- **Manage KPIs** ![KPI icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/kpi_content_type.png)—opens the KPIs and Metrics Center for the current log.
- **Share log** ![Share icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/share.png)—shares the current event log with other users in your workspace, assigning Viewer, Editor, or Owner permissions.
- **Search node** ![Search icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/search.png)—searches for a node on the process map by activity name and highlights matching nodes on the canvas.
- **Keyboard shortcuts** ![Keyboard icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/keyboard.png)—opens a reference panel listing all available keyboard shortcuts for Process Discoverer.
- **Show/hide panels** ![Accordion unfolded 180 icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/accordion_unfolded_180.png)—shows and hides the settings panels on the left side of Process discoverer to maximize the canvas area.

## (2) View and Overlay

The View settings control how the process map appears. The Overlay settings control what metric appears on each node and arc.

**View panel**

- **Process map BPMN model toggle**—switches between the process map view and a Business Process Model and Notation (BPMN) model view. When turned on, Process discoverer generates a structured BPMN model from the event log.
- **Perspective** ![Perspective icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/perspective.png)—switches the process map between three views.
    - **Activity**—shows the sequence of activities. This view is the default.
    - **Resource**—shows which individuals performed the work.
    - **Role**—shows which job roles performed the work.

**Overlay panel**

- **Frequency** ![Tally icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/tally.png)—shows frequency statistics for each activity and path. This view is the default. From the aggregation dropdown list, select an option to control what value appears on each activity and arc, and which activities the overlay highlights as highest or lowest:
    - **Case**—the number of cases that pass through each activity or arc.
    - **Relative case**—the percentage of cases that pass through each activity or arc.
    - **Average**—the average number of times each activity occurs per case.
    - **Total**—the total number of executions of each activity across all cases.
    - **Total rework**—the total number of repeat executions of each activity, excluding the first occurrence per case.
    - **Median**—the median number of executions per case.
    - **Max**—the highest number of executions in any single case.
    - **Min**—the lowest number of executions in any single case.
- **Duration** ![Hourglass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/hourglass.png)—shows how long cases spend at each activity or transition. From the aggregation dropdown list, select an option to control what duration value appears on each activity and arc:
    - **Average**—the average duration across all executions of each activity.
    - **Average-per-case**—the average of each case's total time spent at the activity, including repeated executions.
    - **Total**—the total time spent at each activity across all cases.
    - **Total rework**—the total duration of repeat executions only, excluding the first occurrence per case.
    - **Median**—the median duration across all executions.
    - **Max**—the longest single execution of each activity.
    - **Min**—the shortest single execution of each activity.
- **Cost** ![Cost icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/cost.png)—shows the cost associated with each activity. Available only if the log has a cost center configured. From the aggregation dropdown list, select an option to control what cost value appears on each activity and arc:
    - **Average**—the average cost across all executions of each activity.
    - **Total**—the total cost of each activity across all cases.
    - **Total rework**—the total cost of repeat executions only, excluding the first occurrence per case.
    - **Median**—the median cost across all executions.
    - **Max**—the highest cost of any single execution.
    - **Min**—the lowest cost of any single execution.

When you select an overlay as the primary metric, click the show/hide icon ![Eye open other icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/eye_open_other.png)/![Eye close icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/eye_close.png) next to either of the other two overlays to display it as a secondary metric on the process map.

## (3) Abstraction

The Abstraction settings control how much detail the process map shows.

- **Abstract by**—sets the abstraction mode. By default, sliders move from High to Low, showing the most frequent activities and paths. Reversing the direction—moving from Low to High—shows infrequent paths and outlier behavior rather than the most common flow. Use this setting for outlier analysis and anomaly investigation.
- **Nodes** slider—sets the percentage of activities to show. A lower value shows only the most frequent activities.
- **Arcs** slider—sets the percentage of connections to show. A lower value shows only the most common paths.
- **Parallelism** slider—controls how many concurrently occurring activities the map merges into parallel branches. A higher value merges more activities into parallel flows.

## (4) Cases and Variants

Click any node or arc on the canvas to open the Cases and Variants panel. It shows the cases and variants that pass through the selected element.

- **Cases**—lists individual cases that include the selected element, with their start time, end time, and duration.
- **Case variants** ![Case variant icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/filter_case_variant.png)—lists distinct pathways that include the selected element, sorted by frequency. Each row shows the variant sequence and the number of cases that follow it.
- **Activity instances** ![Activity instances icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/flag_other.png)—lists individual activity executions within the selected element, including the case ID, resource, start time, end time, and duration of each instance.
- **Perspective** ![Perspective icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/perspective.png)—filters the panel data by **Activity**, **Resource**, or **Role**. Switch perspective to see which resources or roles handle the cases and variants passing through the selected element.

## (5) Duration and Cost

The Duration and cost panel shows aggregated performance metrics for the cases currently loaded in Process discoverer.

- **Average**—the mean case duration or cost across all cases.
- **Min–Max**—the shortest and longest case duration, or the lowest and highest case cost.
- **Total**—the sum of all case durations or costs.
- **Timeframe**—the start and end dates of the event log currently loaded.

## (6) Canvas

The canvas is the main area of Process discoverer where your process map appears.

- **Node**—a shape representing an activity, resource, or role in your process, depending on the active perspective. Start and end nodes mark the beginning and end of the process.
- **Arc**—a directional arrow connecting two nodes. Arcs show the flow between activities and display frequency, duration, or cost metrics.
- **Metric label**—a number on each node and arc showing the currently selected overlay metric.

Double-clicking a node opens the Activity inspector. The Activity inspector shows the activities that directly precede or follow the selected activity, along with their relative frequency, average frequency, and average duration. You can download this data as a CSV file.

Use the Quick filters panel to apply common filters directly from the canvas. Click the **Quick filters** icon ![Quick filters icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/quick_filters.png) on the canvas to open it.

Use the Agentforce panel to ask natural language questions about your process directly in Process discoverer. Click the **Agentforce** icon ![Agentforce icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/copilot.png) on the canvas to open it. You can ask questions about process performance, filtered subsets of cases, and comparisons between process variants. See [Discover the Process Model with Agents](https://help.salesforce.com/s/articleView?id=data.pi_visualize_discover_process_model_agents.htm&release=264.0.0&type=5 "Use to ask natural language questions about your process map and get AI-generated insights directly in Process Discoverer.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Agentforce in Process discoverer is turned off by default. Assign the Use Agentforce permission (Salesforce admins) to turn it on.