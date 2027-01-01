---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3a6f20c6ae20809360d0b5d79a813e33bdd7335c00639367995ad761f5acc7b
title: Visualize Your Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ece74cb5423ab7e1f384be2b9b43a0ceb8d31b155baece93da62501b385cbc0
description: Explore your business process as a visual map generated from your event log data to understand how work flows through your organization.
products:
  - Data 360
release: "264"
---
# Visualize Your Process

Explore your business process as a visual map generated from your event log data to understand how work flows through your organization.

## Process Map Overview

After you upload an event log, Process discoverer automatically generates a process map. The process map shows the real sequence of activities in your process, the frequency of each path, and where cases spend the most time. You can adjust the level of detail, switch between metrics and perspectives, filter your data, and save views to return to later.

A process map consists of nodes and arcs. Each node represents an activity in the process. Each arc represents a directly-follows relation—a transition where one activity immediately follows another within a case. The map also includes a start node and an end node, which mark the beginning and end of each case. Apromore always makes sure that every activity on the map lies on a path from the start node to the end node.

## Overlays

Overlays control what metrics appear on nodes and arcs. Apromore uses color intensity and line thickness to represent values—darker colors and thicker lines indicate higher values, making bottlenecks and high-traffic paths easy to spot.

- **Frequency**—shows how often each activity and path occurs.
- **Duration**—shows how long cases spend at each activity and transition.
- **Cost**—shows the cost associated with each activity, if you've defined a cost center.

## Frequency Metrics

By default, nodes and arcs show case frequency: the number of cases in which the activity or transition occurred. You can switch to other frequency types in the overlay settings:

- **Case**—the total count or percentage of cases that include an activity or transition at least once.
- **Relative case**—the percentage of all log cases that contain an activity or transition.
- **Total**—the total number of times the activity or transition occurred across all cases, including repetitions within the same case. If an activity's total frequency exceeds its case frequency, the activity repeats in some cases.
- **Total rework**—the number of repeated executions, calculated by subtracting the number of unique cases from the total occurrence count.
- **Average**—the average case coverage percentage across the dataset.
- **Average frequency**—the average number of times the activity occurs per case across the whole event log.
- **Median**—the middle occurrence count of an activity or transition across all cases.
- **Max**—the highest number of times an activity or transition occurs in a single case.
- **Min**—the lowest number of times an activity or transition occurs in a single case.

Activities appear on a blue color scale. The darker the blue, the higher the frequency.

## Duration Metrics

The duration overlay shows how long activities and transitions take. Activity duration represents processing time—how long the activity itself runs. Transition duration represents waiting time—how long a case waits before the next activity starts.

- **Total**—the sum of all durations for the activity or transition.
- **Average**—the mean duration across all occurrences.
- **Median**—the middle duration value.
- **Max**—the longest duration.
- **Min**—the shortest duration.
- **Average per case**—the total duration divided by the number of cases that include the activity.
- **Total rework**—the duration spent on repeated activity instances.

Activities and transitions appear on a red color scale. The darker the red, the longer the duration. To display all durations in hours for easier comparison, click the **HH** button.

## Cost Metrics

The cost overlay shows the cost of activities and transitions based on the roles that perform them and the time they take. Your event log must include a Roles column, and you must configure cost centers with an hourly rate for each role before you use this overlay.

- **Total**—the total cost across all occurrences.
- **Average**—the mean cost per occurrence.
- **Median**—the middle cost value.
- **Max**—the highest cost.
- **Min**—the lowest cost.
- **Total rework**—the cost of repeated activity instances.

- **Performance**—filter cases by duration, waiting time, or processing time.
- **Attribute**—filter cases by a specific case or event attribute value.
- **Path**—filter cases that follow or don't follow a specific sequence of activities.

You can apply multiple filters simultaneously to progressively narrow your analysis.

- **[Discover the Process Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_discover_process_model.htm&release=264.0.0&type=5)**  
    Generate a process map or Business Process Model and Notation (BPMN) model from your event log and explore it by using overlays, perspectives, abstraction settings, and filters.
- **[Filter an Event Log](https://help.salesforce.com/s/articleView?id=data.pi_visualize_filter_log.htm&release=264.0.0&type=5)**  
    Narrow your analysis to a subset of cases or events by applying filter criteria in the Filter Log window.
- **[Save and Reuse Filters](https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_filters.htm&release=264.0.0&type=5)**  
    Save a filter to reapply it later, manage the criteria in a filter, and reuse a filter as a template across event logs.
- **[Manage Calendars](https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_calendars.htm&release=264.0.0&type=5)**  
    Define the working hours and holidays that Apromore uses to calculate duration, waiting time, and simulation results.
- **[Manage Cost Centers](https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_cost_centers.htm&release=264.0.0&type=5)**  
    Assign an hourly cost to each role so that Apromore can show the cost of activities on the process map.
- **[Identify Bottlenecks](https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_identify_bottlenecks.htm&release=264.0.0&type=5)**  
    Use duration overlays and performance filters in Process discoverer to identify where cases are spending the most time in your process.
- **[Identify Rework Loops](https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_identify_rework_loops.htm&release=264.0.0&type=5)**  
    Use rework metrics and filters in Process discoverer to find activities that repeat within cases, indicating errors or inefficiencies in your process.
- **[Create and Manage Process Views](https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_process_views.htm&release=264.0.0&type=5)**  
    Save, organize, and reuse specific configurations of the process map so you can return to the same analysis without reapplying settings each time.
- **[Compare Process Variants](https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_compare_variants.htm&release=264.0.0&type=5)**  
    Compare two filtered subsets of your process side by side to understand the differences between fast and slow cases, compliant and non-compliant cases, or any other meaningful grouping.
- **[Create a BPMN Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_create_bpmn.htm&release=264.0.0&type=5)**  
    Build a structured Business Process Model and Notation (BPMN) model from your event log.
- **[Animate Multiple Logs on a BPMN Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_animate_multiple_logs.htm&release=264.0.0&type=5)**  
    Replay two or more event logs together on a single BPMN model to compare how different variants of the same process behave against the intended design.
- **[Model Properties](https://help.salesforce.com/s/articleView?id=data.pi_visualize_model_properties.htm&release=264.0.0&type=5)**  
    Capture structured metadata and governance information about your process models in Apromore. Properties store details such as an account manager's name, a compliance status, or an approval amount, so that you can manage and govern your processes consistently.
- **[Add Governance Properties to a Process View](https://help.salesforce.com/s/articleView?id=data.pi_visualize_add_governance_properties.htm&release=264.0.0&type=5)**  
    Attach governance metadata to a saved process view so that you can document, manage, and govern your process analyses consistently.
- **[Manage Model Properties with Apromore Example](https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_model_properties.htm&release=264.0.0&type=5)**  
    Follow a scenario that creates a governance property, assigns it to a process model and to a model element, and then reviews and removes property values in Apromore.