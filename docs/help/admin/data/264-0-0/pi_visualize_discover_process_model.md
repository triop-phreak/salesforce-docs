---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1ba55d5ec31fa0d03a122691dfee7980e46800d1b7a4f823d7cc4e4697f0968
title: Discover the Process Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_discover_process_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_discover_process_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f05171431aed2f3067dc1b69fd50cdc269026c0d2cc2b6df30dc0c728fd3277
description: Generate a process map or Business Process Model and Notation (BPMN) model from your event log and explore it by using overlays, perspectives, abstraction settings, and filters.
products:
  - Data 360
release: "264"
---
# Discover the Process Model

Generate a process map or Business Process Model and Notation (BPMN) model from your event log and explore it by using overlays, perspectives, abstraction settings, and filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d19748e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19748e55 ">To discover a process model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19748e55 ">Discover models from logs</td>

          </tr>
        </tbody>
      </table>

**Process discoverer** is the main analysis environment in Apromore. It generates a visual representation of your process directly from your event log data, showing you what's happening rather than what's assumed to happen.

1. Open your event log in **Process discoverer**.
    
    1. In the Apromore Portal, right-click the event log and select **Discover model** > **From full log**.
        
        **Process discoverer** opens and shows the event log as a process map. Each node represents an activity, and each arc represents the flow between activities.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip You can also double-click the event log to open it directly in **Process discoverer**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note If you analyze a flow process, open **Process discoverer** directly from Flow. From the flow's list view or flow tab, use the one-click analysis action to open Process discoverer with the Flow event log preloaded. This action is available when execution data ingestion is enabled for the flow using the **Discover process** option, and you have the permission to discover processes.
2. Adjust the level of detail by using the abstraction sliders.
    
    1. In the **Abstract by** section, drag the **Nodes** slider to set the percentage of activities to show.
    2. Drag the **Arcs** slider to set the percentage of transitions to show.
    3. To analyze outliers and rarely taken paths, switch the ordering from **High** to **Low**.
        
        The abstraction reverses so that the map shows the least frequent activities and transitions instead of the most frequent ones.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip Start with a higher abstraction level to see the main flow, then reduce it to reveal less common paths and edge cases.
3. View frequency data to see how often each activity and path occurs.
    
    1. In the **Overlay** section, select **Frequency**.
    2. From the aggregation dropdown list, select an option.
        
        - **Case**—the number of cases in which each activity or arc occurs.
        - **Relative case**—the percentage of cases that pass through each activity or arc.
        - **Average**—the average number of times each activity or arc occurs per case.
        - **Total**—the total number of executions of each activity or arc occurs across all cases", which is ungrammatical.
        - **Total Rework**—the total number of repeat executions, excluding the first occurrence per case.
        - **Median**—the median number of executions per case.
        - **Max**—the highest number of executions in any single case.
        - **Min**—the lowest number of executions in any single case.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip If an activity's total frequency exceeds its case frequency, the activity repeats in some cases—a sign of rework.
4. View duration data to see how long cases spend at each activity and transition.
    1. In the **Overlay** section, select **Duration**.
    2. From the aggregation dropdown list, select an option.
        
        - **Average**—the average duration across all executions of each activity.
        - **Average-per-case**—the average of each case's total time spent at the activity, including repeated executions.
        - **Total**—the total time spent at each activity across all cases.
        - **Total Rework**—the total duration of repeat executions only, excluding the first occurrence per case.
        - **Median**—the median duration across all executions.
        - **Max**—the longest single execution of each activity.
        - **Min**—the shortest single execution of each activity.
5. View cost data to see the cost associated with each activity.
    
    1. In the **Overlay** section, select **Cost**.
    2. From the aggregation dropdown list, select an option.
        
        - **Average**—the average cost across all executions of each activity.
        - **Total**—the total cost of each activity across all cases.
        - **Total Rework**—the total cost of repeat executions only, excluding the first occurrence per case.
        - **Median**—the median cost across all executions.
        - **Max**—the highest cost of any single execution.
        - **Min**—the lowest cost of any single execution.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note The Cost overlay is available only if you've configured a cost center for the event log.
6. Change the perspective to see the process from a different viewpoint.
    
    1. In the **View** section, click the **Perspective** dropdown list.
    2. Select **Activity**, **Resource**, or **Role**.
    
    - **Activity**—nodes represent process steps in sequence. The Activity perspective is the default view.
    - **Resource**—nodes represent individual workers. Arcs represent handoffs between workers. Use the Duration overlay to identify which handoffs have the longest waiting times.
    - **Role**—nodes represent job roles. Arcs represent handoffs between roles. Use this view to identify which roles contribute to bottlenecks without focusing on specific individuals. Roles come from the cost center and calendar configuration for the event log.
7. Optionally, define a work schedule for the event log by managing calendars.
    
    Calendars define the working hours for roles in your organization. When you apply a calendar to an event log, duration and waiting time calculations exclude time outside working hours. For example, if the organization works Monday through Friday, delays on weekends don't count as waiting time.
8. Optionally, define the cost of roles in the event log by managing cost centers.
    
    Cost centers assign an hourly cost to each role in the event log. After set costs, the Cost overlay shows the calculated cost for each activity and transition.
9. Optionally, switch to a BPMN model view.
    1. In the **View** section, turn on **BPMN Model**.
        
        Process discoverer discovers a BPMN model from your event log and shows it on the canvas. The BPMN view includes exclusive (XOR) gateways that show alternative paths and rework loops, and parallel gateways that show activities running concurrently.
10. Optionally, view two metrics simultaneously.
    1. In the **Overlay** section, turn on the secondary metric option.
    2. Select the secondary metric to show alongside the primary metric.
11. Optionally, animate the process to visualize how cases flow over time.
    1. In Process discoverer, click the **Animate** icon in the toolbar.
    2. Click **Play** to start the animation.
        
        Tokens move through the process map showing how cases circulate through activities over time. Activities where tokens accumulate are bottlenecks. Use the speed control to slow down or speed up the animation. A token that passes around an activity's border marks a skipped activity.
    3. To animate the log on its BPMN model instead, switch the view from process map to BPMN model, click **Animate**, and then click **Play**.
        
        The tokens move through the BPMN model's activities and gateways so that you can see how cases behave against the structured model. To recolor the tokens, click the pie chart. A token that passes around an activity's border marks a skipped activity.
12. Optionally, inspect an activity to see which activities precede or follow it.
    1. Double-click a node on the canvas.
        
        The Activity Inspector opens. It shows the activities that directly precede or follow the selected activity, along with their relative frequency, average frequency, and average duration. To export this data, click **Download CSV**.
13. Optionally, filter the log by case attributes by using Quick Filters.
    1. On the canvas, click the **Quick Filters** icon.
        
        The Quick Filters panel opens. It shows the case attributes the extract, transform, load (ETL) process flagged for filtering, such as claim value or product group.
    2. Select the attribute values to filter on.
        
        The process map updates to show only the cases that match your selection.
14. Filter the log to focus your analysis on a specific subset of cases.
    
    In the toolbar, click **Filter** to open the Filter Log window, where you apply case and event criteria to narrow the process map. See [Filter an Event Log](https://help.salesforce.com/s/articleView?id=data.pi_visualize_filter_log.htm&release=264.0.0&type=5 "Narrow your analysis to a subset of cases or events by applying filter criteria in the Filter Log window.").
15. Save your process view to preserve the current overlay, perspective, abstraction settings, and filters.
    1. In the toolbar, open the **Save** dropdown list, and click **Save view**.
    2. Enter a name for the view and click **OK**.
        
        You can see the views in the **Inventory** page in the Portal.
16. Optionally, load a previously saved process view.
    1. In the toolbar, click **Load View**.
        
        A list of saved views for the current event log opens.
    2. Select the view to load.
        
        Process discoverer restores the overlay, perspective, abstraction settings, and filters from the saved view.

After exploring the process map, apply filters to focus on a specific subset of cases. See [Visualize Data Quick Start Guide](https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_visualize.htm&release=264.0.0&type=5 "Explore your business process as a visual map to understand how work flows through your organization.").