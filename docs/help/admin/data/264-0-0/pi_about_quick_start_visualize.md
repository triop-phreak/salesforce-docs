---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57b1e097935d23e2e97259a37e1b1a71ed9fee6f5e9ec357b8ffd91dcc1d3569
title: Visualize Data Quick Start Guide
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_quick_start_visualize.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_visualize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b466d48c1a15ac4cdc240f2909996cf29af17c60f65ae7de0c51f16ab58b63b7
description: Explore your business process as a visual map to understand how work flows through your organization.
products:
  - Data 360
release: "264"
---
# Visualize Data Quick Start Guide

Explore your business process as a visual map to understand how work flows through your organization.

After you connect your event log data, Apromore generates a process map that shows the real sequence of activities, the frequency of each path, and where cases slow down or get reworked.

1. Open your process in **Process discoverer**.
    1. In the Apromore Portal, locate your event log.
    2. Double-click the log to open it in **Process discoverer**.
        
        Apromore generates a process map automatically. Each node represents an activity and each arc represents the flow between activities.
2. Adjust the level of detail.
    
    The process map starts with a default level of abstraction. Adjust the sliders to show more or less of your process.
    
    1. In the **Abstract by** section, drag the **Nodes** slider to set the percentage of activities to display.
    2. Drag the **Arcs** slider to set the percentage of connections to display.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip Start with a higher abstraction to see the main flow of your process, then gradually reduce it to reveal less common paths and edge cases.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip To focus on infrequent paths and outliers instead of the most common flow, change the ordering from **High** to **Low**. This reverses the abstraction so the rarest activities and transitions appear first—useful for anomaly detection.
3. Switch the overlay metric to answer different questions about your process.
    
    By default, the process map shows case frequency—the number of cases in which each activity appears.
    
    1. In the **Overlay** section, select the metric to display.
        
        - Select **Frequency** to see how often each activity and path occurs.
        - Select **Duration** to see how long cases spend at each activity and transition.
        - Select **Cost** to see the cost associated with each activity, if you've defined a cost center.
    2. If you selected **Frequency**, select the frequency type from the dropdown.
        
        - **Case**—displays the total count or percentage of cases that include an activity or transition at least once.
        - **Relative case**—shows the percentage of all log cases that contain an activity or transition.
        - **Average**—represents the average case coverage percentage across the dataset.
        - **Total**—the total number of times each activity occurred across all cases.
        - **Total rework**—the total number of repeated executions by subtracting the number of unique cases from the total occurrence count.
        - **Average frequency**—the average number of times each activity occurs per case.
        - **Median**—identifies the middle occurrence count of an activity or transition across all cases.
        - **Max**—shows the highest number of times an activity or transition occurs in a single case.
        - **Min**—shows the lowest number of times an activity or transition occurs in a single case.
4. Animate the process to see how cases flow over time.
    
    Animation replays your event log as tokens moving through the process map, showing you where cases slow down or queue up during a specific period.
    
    1. In the toolbar, click **Animate**.
        
        **Process discoverer** loads the event log into the animation player and displays the log time frame.
    2. To start the animation, click **Play**.
        
        Tokens representing active cases move through the process map in real time. Nodes with accumulating tokens indicate bottlenecks or queues.
    3. Drag the timeline slider to jump to a specific period and observe how bottleneck patterns change over time.
5. View log statistics to understand the overall shape of your data.
    1. In the toolbar, click **Down-arrow**.
        
        The log statistics panel displays a summary of the event log, including:
        
        - Total cases and case variants
        - Total activity instances
        - Average, minimum, and maximum case duration
        - Overall log time frame
6. Change the perspective to see who is doing the work and when.
    
    By default, the process map shows your process from the activity perspective.
    
    1. In the **View** section, select a perspective from the **Perspective** dropdown.
        
        - Select **Activity** to see the sequence of steps in the process.
        - Select **Resource** to see which individuals performed the work.
        - Select **Role** to see which job roles performed the work.
7. Optionally, to switch to a BPMN model view, in the **View** section, move the slider **BPMN model**.
    
    Apromore discovers a BPMN model from your event log and displays it on the canvas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note The BPMN model is a discovered representation of your process based on the event log data. You can save it and edit it further in the BPMN Editor.
8. To drill into a specific activity or transition to see which cases pass through it, click **Cases** or **Case variants** from the panel.
    
    Use this panel to inspect individual cases or identify which variants share that path.
9. Filter the log to focus your analysis.
    
    Use filters to narrow your process map to a specific subset of cases—for example, cases that took longer than expected or cases that followed an unusual path.
    
    1. In the toolbar, click **Filter**.
    2. In the **Filter log** window, select a filter type.
        
        - Select **Performance** to filter cases by duration, waiting time, or processing time.
        - Select **Attribute** to filter cases by a specific case or event attribute value.
        - Select **Path** to filter cases that follow or don't follow a specific sequence of activities.
    3. Configure the filter criteria and click **Apply**.
        
        The process map updates to show only the cases that match your filter.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip You can apply multiple filters simultaneously to progressively narrow your analysis. Use **Undo** to remove the last filter applied without clearing all filters.
10. Save your process view.
    1. In the toolbar, click **Save**.
    2. Enter a name for the view and click **OK**.
        
        Saved views appear on the **Inventory** tab when you select the log in the Apromore Portal.

Now that you can see your process, you're ready to analyze its performance and identify opportunities for improvement. See [Analyze and Optimize Quick Start Guide](https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_analyze.htm&release=264.0.0&type=5 "Measure your process performance, identify the root causes of problems, and test improvements before you implement them.").

#### See Also

- [Analyze and Optimize Quick Start Guide](https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_analyze.htm&release=264.0.0&type=5 "Measure your process performance, identify the root causes of problems, and test improvements before you implement them.")