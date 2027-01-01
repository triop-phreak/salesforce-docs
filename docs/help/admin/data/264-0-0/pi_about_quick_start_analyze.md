---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23d41bd1c818d0844e90947b51219e25348afd4ecb52e7720e9e9590ec10f17d
title: Analyze and Optimize Quick Start Guide
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_quick_start_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 911ca085704f86a787691d32eead703d2750f99d242f3bc37e3b440397b43135
description: Measure your process performance, identify the root causes of problems, and test improvements before you implement them.
products:
  - Data 360
release: "264"
---
# Analyze and Optimize Quick Start Guide

Measure your process performance, identify the root causes of problems, and test improvements before you implement them.

After you visualize your process in **Process discoverer**, use KPIs, root cause analysis, and simulations to go deeper. Identify what's driving performance issues and which changes will have the most impact.

1. Create a KPI to define what good performance looks like for your process.
    
    Set a target and Apromore tracks whether your process is meeting, approaching, or exceeding its threshold.
    
    1. In the Apromore Portal, right-click the event log and select **KPIs**.
    2. Click **Add new**, and select **KPI**.
    3. Enter a name for the KPI.
    4. Select the metric to measure—for example, **Case-level** or **Process-level**.
    5. Set the KPI target and select whether the goal is to stay above or below the threshold.
    6. Click **Create**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip To receive an alert when a KPI exceeds its target threshold, click **Notifications** after saving and turn on **KPI threshold notifications**. You can select in-app notifications, email notifications, or both.
2. Compare process variants to identify what distinguishes fast cases from slow ones.
    
    Variant analysis reveals activity-level differences between two subsets of your process—for example, cases that met an SLA versus those cases that didn't.
    
    1. In **Process discoverer**, apply a filter to isolate a subset of cases—for example, cases with a duration under four weeks.
    2. Save the filtered log as a separate event log.
    3. Repeat for the contrasting subset—for example, cases that exceeded four weeks.
    4. In the Apromore Portal, select both event logs, right-click, and select **Compare variants**.
        
        The Variant Comparator opens with both process maps overlaid. Activities and transitions unique to each variant are color-coded, and shared elements appear in gray.
    5. Switch to the **Duration** overlay to identify transitions that add significant waiting time in the slower variant.
    6. Review the statistics panel to compare case counts, activity instances, and average durations between the two variants.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
        
        Tip A higher number of activity instances in the slow variant relative to its case count often indicates rework loops—cases revisiting activities instead of progressing.
3. Perform root cause analysis to identify which attributes correlate with cases that exceed the KPI target.
    
    Root cause analysis identifies which attributes in your process—such as region, product type, or resource—are most strongly associated with cases that exceed a KPI.
    
    1. In the Apromore Portal, click **KPIs & Metrics** and select the KPI that you want to analyze.
    2. Right-click the KPI and select **Investigate**, then select **All attributes & stats**.
    3. Click an attribute to see a breakdown of how its values relate to good and bad outcomes.
    4. Interpret the findings for each attribute value listed in the results.
        
        - **Violation rate**—the percentage of cases with that attribute value that exceed the KPI threshold.
        - **Risk ratio**—how many times more likely those cases are to exceed the threshold compared to cases without that attribute value. Rank by risk ratio to find the most impactful root causes.
        - **Sub-population**—the number of cases in the log that have that attribute value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note Investigate works best when your event log includes rich case attributes, such as region, channel, product type, or customer segment. The more context your data contains, the more meaningful the findings.
4. Run a simulation to predict the impact of a process change before implementing it.
    
    Simulations run against a BPMN model with a defined simulation scenario.
    
    1. In the Apromore Portal, open your BPMN model in the BPMN editor.
    2. Click **Simulate** in the BPMN Editor.
    3. Configure the simulation parameters.
        
        - On the **General** tab, set the inter-arrival time—how often new cases enter the process—and the simulation time frame.
        - On the **Tasks** tab, set the duration distribution and fixed cost for each activity.
        - On the **Roles** tab, define the roles that perform each task, including the number of resources, cost per hour, and working timetable.
        - On the **Gateways** tab, define the path cases take at decision points—either by probability or by condition.
        
        Key parameters to configure:
        
        - **Inter arrival time**—how often new cases start. Set this on the **General** tab to reflect the real rate at which work enters your process.
        - **Task durations**—the time each activity takes. Use a distribution (for example, normal or exponential) to model variation in activity durations realistically.
        - **Roles and resource counts**—who performs each task and how many people are available. Increasing resource counts in a bottleneck role is a common scenario to test.
        - **Working timetables**—the hours and days resources are available. Apply a business calendar so the simulation respects working hours.
        - **Gateway probabilities**—the likelihood of each path at a decision point. Set these to match the routing proportions in your event log.
    4. Click **Save** and select your save as option.
    5. In the BPMN editor, click **Simulate**.
    6. Enter a name for the simulated log and click **Save**.
        
        Apromore runs the simulation and saves the output as an event log in the same folder as your BPMN model.
    7. In the Apromore Portal, select both the original event log and the simulated log.

After you've analyzed your process and validated improvements through simulation, set up dashboards and KPI monitoring to track performance over time. See [Monitoring Quick Start Guide](https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_monitor.htm&release=264.0.0&type=5 "Track the health of your business process over time by using dashboards and KPIs.").

#### See Also

- [Monitoring Quick Start Guide](https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_monitor.htm&release=264.0.0&type=5 "Track the health of your business process over time by using dashboards and KPIs.")