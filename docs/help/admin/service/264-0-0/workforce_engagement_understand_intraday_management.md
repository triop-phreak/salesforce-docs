---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37e319fc642367cac383c335dc1f878f92abea6f541eea45be8c540e0bdb73e1
title: Understand Intraday Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_understand_intraday_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_understand_intraday_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1f4dedd62c10f6f998dab9974b27a2377eac5588d92a750cf294dcdf89d2241
description: Equip supervisors and planners with real-time schedule visualization, staffing metrics, and automated shift activity optimization. Track real-time adherence of workers to their assigned shift activities while dynamically adapting schedules to workload fluctuations, labor constraints, skills, and fatigue limits maximizing operational efficiency and preventing agent burnout.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Understand Intraday Management

Equip supervisors and planners with real-time schedule visualization, staffing metrics, and automated shift activity optimization. Track real-time adherence of workers to their assigned shift activities while dynamically adapting schedules to workload fluctuations, labor constraints, skills, and fatigue limits maximizing operational efficiency and preventing agent burnout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

## Intraday Management Dashboard Overview

Review representative shifts, staffing levels, and resource absences for the selected day. Track real-time adherence of workers to their assigned shift activities to identify schedule deviations and maintain optimal service coverage.

## Staffing Grid

The staffing grid displays three staffing metrics:

 
| Metric | Description |
| --- | --- |
| Scheduled Staffing | Count of shifts at a specific hour |
| Required Staffing | Pulled from the selected Capacity Plan |
| Net Staffing | Delta between Scheduled Staffing and Required Staffing |

Net Staffing indicates your staffing status for the hour:

- A positive value indicates overstaffing.
- A value of zero indicates that staffing meets the requirement.
- A negative value indicates understaffing.

## Shift Activity

Track real-time adherence of workers to their assigned shift activities, overall shift durations, and resource absences using distinct visual color indicators on the live timeline enabling supervisors to spot coverage gaps and schedule deviations at a glance.

  
| Element / Activity Type | Visual Indicator / Color | Description |
| --- | --- | --- |
| Shift | Light Blue / Slate | Standard work shift container assigned to a representative. |
| Resource Absence | Light Purple | Approved time off, sick leave, or scheduled absence during work hours. |
| Productive Activities | Red | Work segment assigned to handling customer interactions across voice calls, live chat/messaging, and asynchronous email channels. |
| Break | Yellow | Scheduled rest time or meal break during a representative's shift. |
| Non-Work / Non-Productive | Gray | Scheduled time for activities outside direct customer work, such as training, meetings, or administrative tasks. |

## Staffing Grid Metrics

View and compare required staffing against available staffing during the day of service to easily track over- and understaffing ensuring supervisors maintain proper coverage and reliably meet operational plans.

 
| Metric | Description |
| --- | --- |
| Scheduled Staffing | Count of shifts assigned at a specific hour. |
| Required Staffing | Pulled directly from the selected Capacity Plan. |
| Net Staffing | Delta between Scheduled Staffing and Required Staffing. |

## Time Zone Localization

Align intraday timelines, shift activities, and metrics with the user's personal or service territory time zone, preventing schedule misinterpretations and streamlining cross-regional team management.

 
| Feature Aspect | Details |
| --- | --- |
| Dashboard Display | Updates time displays across shifts, resource absences, and the staffing grid based on user settings. |
| Personal Localization | Ensures shift bars, current-time indicator lines, and staffing counts display in your local time zone without modifying organization-wide default settings. |

- **[Configure Workforce Engagement](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_workforce_engagement2.htm&release=264.0.0&type=5)**  
    Provide supervisors with direct access to real-time intraday monitoring and schedule visibility.
- **[Admin Checklist for Intraday Management Setup](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_intraday_management.htm&release=264.0.0&type=5)**  
    Before your planners can launch and use the Intraday Management dashboard, configure Workforce Engagement for Intraday Management. The steps differ depending on whether you’re using an Omni-Channel queue-based routing workflow.
- **[Create the Intraday Omni Supervisor Page](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_the_intraday_omni_supervisor_page.htm&release=264.0.0&type=5)**  
    Build the custom Lightning Web Component (LWC) page required to embed Intraday Management inside Omni Supervisor.
- **[Add Intraday Tab to Supervisor Configurations](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_intraday_tab_to_supervisor_configurations.htm&release=264.0.0&type=5)**  
    Add the Intraday tab to supervisor configurations so supervisors can access intraday management metrics directly within Omni Supervisor.
- **[Configure Scheduling Objectives](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_scheduling_objectives.htm&release=264.0.0&type=5)**  
    Establish maximum thresholds for continuous high-effort tasks and enforce required rest intervals during agent shifts.
- **[Link Intraday Dashboard to a Capacity Plan](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_link_intraday_dashboard_to_a_capacity_plan.htm&release=264.0.0&type=5)**  
    Link a valid capacity plan to view staffing metrics against forecasted workload requirements on the live timeline.
- **[Configure Shift Activities](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_shift_activities.htm&release=264.0.0&type=5)**  
    Generate optimized shift activity schedules to redistribute agent tasks based on real-time workload volumes, skills, fatigue parameters, and operational priorities, maximizing task productivity while maintaining balanced service coverage.
- **[Configure Personal Time Zone](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_personal_time_zone.htm&release=264.0.0&type=5)**  
    Configure your personal time zone in Salesforce so schedules, shift activities, and intraday timelines align accurately with your local region.
- **[Send Out-of-Adherence Alerts from Workforce Management](https://help.salesforce.com/s/articleView?id=service.send_out_of_adherence_alerts_from_workforce_management.htm&release=264.0.0&type=5)**  
    Eliminate the need for supervisors to manually monitor agent availability. Automatically detect when a service representative's actual status doesn't align with their scheduled availability and trigger a notification. Leverage Salesforce Flows to automate real-time alerts through your preferred channel, whether it's Salesforce Lightning Notifications, Slack, or custom integrations with third-party applications. Notify managers, supervisors, and even service reps immediately to enable faster visibility, proactive intervention, and improved workforce adherence.