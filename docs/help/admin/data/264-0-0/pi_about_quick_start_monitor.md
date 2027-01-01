---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c540835537309e8db0f8e9d4f29f557e312db498685ee69eb05c7a568abf6256
title: Monitoring Quick Start Guide
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_quick_start_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a9cd848a5b0cad60b7198e02c5ab0d7f8e3576ddc479d8d9ddc65563e2a2602
description: Track the health of your business process over time by using dashboards and KPIs.
products:
  - Data 360
release: "264"
---
# Monitoring Quick Start Guide

Track the health of your business process over time by using dashboards and KPIs.

After you connect your data and analyze your process, use Apromore dashboards to monitor performance metrics continuously.

1. Create a dashboard.
    1. In the Apromore Portal, select your event log.
    2. Click the more action option, and select **Dashboards** and select **New dashboard**.
    3. Enter a name for the dashboard, and click **Save**.
2. Add a KPI tile to display whether your process is meeting its target.
    1. In the dashboard editor, click **Add widget**, and select **Tile**, then select **KPIs & Metrics**.
    2. In the Add KPI or metric window, select an event log, or a KPI doc, and click **Add**.
    3. To display the details, click the **KPI** tile.
    4. Optionally, change the display type to **Design** to show the KPI value as a semi-radial visual.
3. Add a performance chart to visualize how process metrics change over time.
    
    1. In the dashboard editor, click **Add widget**, and select **Chart**. Select **Log data** from the list.
    2. Click the chart to open its settings.
    3. In the **Analysis type** dropdown list, select **Performance trend**.
    4. In the **Grouping strategy** section, select how to assign cases to each time period.
        
        - **Cases start in the interval**—includes cases that started during the period, regardless of when they ended.
        - **Cases end in the interval**—includes cases that ended during the period.
        - **Cases start and end in the interval**—includes only cases that both started and ended within the period.
        - **Cases are active in the interval**—includes all cases that were active at any point during the period.
    5. In the **Unit** field, select the time unit— **Week**, **Month**, **Quarter**, **Semester**, or **Year**.
    6. In the **Y-axis** dropdown list, select the metric to track—for example, **Case duration**, **Waiting time**, or **Number of cases**.
    7. Select the aggregation—for example, **Average** or **Total**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip You can add up to two more Y-axes to the same chart to compare multiple metrics side by side—for example, average case duration alongside average waiting time to diagnose whether bottlenecks are in active work or in queuing.
4. Add a work-in-progress chart to spot backlogs before they become problems.
    
    A work-in-progress (WIP) chart shows how many cases are active at any point in time.
    
    1. In the dashboard editor, click **Add widget**, and select **Chart**, and select your data type.
    2. Click the chart to open its settings.
    3. In the **Analysis type** dropdown list, select **Work in progress**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip A rising WIP curve means that cases are accumulating faster than they're completing—a sign of a bottleneck. A flat or falling curve indicates balanced throughput.
5. Check conformance to identify where actual process behavior deviates from the intended design.
    1. In the Apromore Portal, select an event log and a BPMN model.
    2. Right-click and select **Conformance checking**.
    3. In the Conformance checking window, click a case variant in the case variants panel to highlight its deviations on the process model.
    4. Click **Show legend** to see the color coding for missing activities, extra activities, and correct behavior.
    5. Use **Sort** to reorder variants by percentage, cases, alignment, or duration.
6. Share your dashboard.
    
    Changes save automatically in the dashboard editor.
    
    1. To share the dashboard, click the **Share** icon, enter the username, and select their permission level—**Viewer**, **Editor**, or **Owner**.
    2. Click **Share**.
    3. To set the dashboard as your home page, open the dashboard and click **Set as home** in the toolbar.
        
        The dashboard opens automatically each time you log in, giving you immediate access to your key process metrics.

You've completed the core Apromore workflow—connect, visualize, analyze, and monitor. To go deeper, explore the full documentation for each area or start building more advanced dashboards for your organization.