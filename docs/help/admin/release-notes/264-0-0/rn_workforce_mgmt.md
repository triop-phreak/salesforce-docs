---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0bc12ebb0c91d1436ac009473f907f233aae4b103e50383a4a7435dba29b26c
title: Workforce Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_workforce_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3f80548b5ac5d22aaaf6e5773b477efd94ea6f52d236407cbfd1786f32f840d
description: Forecast demand, plan capacity, and schedule your contact center workforce. Create workloads from historical queue data, generate forecasts, calculate staffing requirements by job profile, and automatically create and assign shifts. Monitor workforce activity with Intraday and support employee self-service with integrated work calendars.
products:
  - Cross Cloud
release: "264"
---
# Workforce Management

Forecast demand, plan capacity, and schedule your contact center workforce. Create workloads from historical queue data, generate forecasts, calculate staffing requirements by job profile, and automatically create and assign shifts. Monitor workforce activity with Intraday and support employee self-service with integrated work calendars.

- **[Simplify Workforce Management Discovery and Setup](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_discovery_setup.htm&release=264.0.0&type=5)**  
    Use Salesforce Go to discover and configure Workforce Management features from a single location in Setup. Access feature information, configuration guidance, and related resources to help you set up Workforce Management.
- **[Support Skills-Based Planning with Work Skill Groups](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_work_skill_groups.htm&release=264.0.0&type=5)**  
    Create work skill groups by selecting specific skills, either individual skills or combinations of skills, that represent incoming work patterns to support your staffing decisions. Before you create the work skill group, review work volume from the last 30 days and the number of service resources with at least the selected skills.
- **[Expand Workload Planning Across Multiple Work Sources](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_workload_planning_sources.htm&release=264.0.0&type=5)**  
    Build workloads from Omni-Channel queue-based and skill-based work, Field Service service appointments, and custom objects for Mobile Workforce Management, then choose which dimensions to aggregate by — service channels, work skill groups, queues, regions, or work types.
- **[Forecast Demand with Skills-Based Workloads](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_skills_based_workloads.htm&release=264.0.0&type=5)**  
    Create forecasts from completed workloads to predict future demand, including skill- and skill-group-level demand. Review historical and forecasted Volume and Average Handle Time by interval, channel, and skill group to support workforce planning.
- **[Plan Staffing with Skills-Based Capacity Plans](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_skills_based_capacity_plans.htm&release=264.0.0&type=5)**  
    Select skill groups, channels, and job profiles, configure SLAs, and define work units to calculate staffing requirements for the skills your work requires. Valid job profile and skill group combinations are automatically identified based on shared skills, saving time and helping prevent manual mapping errors.
- **[Compare Required and Available Staffing at a Glance on the Capacity Plan Page](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_compare_staffing_capacity_plan.htm&release=264.0.0&type=5)**  
    See how demand compares to available capacity right on the Capacity Plan record page. A chart shows required capacity against available capacity by job profile, and a detailed table breaks the comparison down further by job profile and channel. Shift requirements are no longer shown by shift templates, and shift creation is now available in Schedule Manager.
- **[Monitor Net Staffing](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_monitor_net_staffing.htm&release=264.0.0&type=5)**  
    View the Net Staffing Grid on Job Profile and Service Resource pages to quickly identify staffing gaps.
- **[Balance Rest and Coverage with More Scheduling Rules](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_scheduling_rules.htm&release=264.0.0&type=5)**  
    Configure Rest Between Shifts, Rest Between Weeks, and Multiple Breaks rules to give schedule optimization more control over rest and coverage. Optimization enforces minimum rest between consecutive shifts and weeks, staggers breaks within set time windows, and schedules work and breaks at 15-minute intervals for greater precision.
- **[Save Time Generating Shifts from Patterns or Capacity Plans](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_generate_shifts_patterns_plans.htm&release=264.0.0&type=5)**  
    Generate multiple shifts at once from a shift pattern or capacity plan, and automatically assign them to eligible service resources. Shifts that can't be automatically assigned remain in Tentative status.
- **[Create Shifts Faster with Drag-and-Drop Templates](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_drag_drop_shift_templates.htm&release=264.0.0&type=5)**  
    Build shifts directly on the scheduling grid by dragging and dropping shift templates and patterns onto the resource and date you need. Quickly create and assign shifts without manually entering shift details.
- **[Generate More Flexible Shift Schedules with Shift Patterns](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_flexible_shift_patterns.htm&release=264.0.0&type=5)**  
    Repeat shift pattern entries by specifying the number of Occurrences for each entry. When generating shifts from a pattern, you can also automatically assign service resources. Shifts that can't be auto-assigned are assigned a status in the Tentative status category.
- **[Organize Shift Work with Shift Activities](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_shift_activities.htm&release=264.0.0&type=5)**  
    Plan work more precisely by breaking scheduled shifts into individual shift activities in Schedule Manager. Add multiple activities to a shift, update existing ones, or remove activities as plans change. Shift activities inherit the parent shift's time zone and move together when you switch the time zone toggle, so schedules stay consistent.
- **[Manage Requests Without Leaving Schedule Manager](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_manage_requests_schedule_manager.htm&release=264.0.0&type=5)**  
    Review and manage resource absence requests directly from Schedule Manager. Review request details in the context of the schedule and approve or reject requests with comments. You can also create and deploy approval flows from the Salesforce Go page.
- **[Find Shifts Faster with Advanced Search and Filters](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_advanced_search_filters.htm&release=264.0.0&type=5)**  
    Quickly find the shifts and service resources you need in Schedule Manager with advanced filters and search. Combine multiple filter criteria, search across supported records and fields, and save frequently used filter combinations for easier access.
- **[Manage Schedules with Scheduling Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_scheduling_agent.htm&release=264.0.0&type=5)**  
    Use natural-language requests to view shift details, create absences, find candidates to cover shifts, or reassign shifts. The Worker Shift Agent provides your shift information for a requested time period. The Scheduling Agent provides shift information for a requested worker, creates absences, finds candidates to cover a shift, and reassigns shifts to a requested worker.
- **[Optimize Intraday Staffing with Real-Time Adherence](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_real_time_adherence.htm&release=264.0.0&type=5)**  
    Spot staffing gaps faster and track schedule adherence right in the Intraday dashboard. Dynamic adherence scores, visual absence indicators, and color-coded status blocks compare scheduled activities against agents' active Omni-Channel statuses. Filter out-of-adherence agents by Job Profile or Service Territory, and set schedule allowance preferences to absorb minor variances. Platform events can trigger flow automation to handle your out-of-adherence process and notifications automatically, extending alerts to channels like Slack or email if an admin configures it.
- **[Gain Visibility Into AI and Agent Performance](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_ai_agent_performance.htm&release=264.0.0&type=5)**  
    Evaluate contact center health faster in the Intraday Adherence Gantt. A dedicated AI workforce row shows hourly metrics for total interactions handled, escalation rates, and containment trends, plus predicted performance for upcoming intervals. Balance rep capacity against real-time AI containment trends to fine-tune resource allocation across channels.
- **[Access Your Schedule Directly from Omni-Channel](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_schedule_from_omni_channel.htm&release=264.0.0&type=5)**  
    Bring assigned shifts and scheduled activities into your Omni-Channel workspace. Now you can manage your schedule from the same place you manage your Omni-Channel status. The schedule automatically scrolls to the current time, making it easier to review your current and upcoming scheduled activities.
- **[Improve the Worker Calendar Experience](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_worker_calendar.htm&release=264.0.0&type=5)**  
    Navigate the Worker Calendar with the keyboard, preview event details without leaving the page, pin the calendar to a custom Lightning page, and refresh it in place to see the latest shifts.
- **[Get Real-Time Notifications About Shift Changes](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_shift_notifications.htm&release=264.0.0&type=5)**  
    Stay up to date with your schedule through real-time Shift Assigned, Shift Unassigned, Shift Starting Soon, and Clock Out Reminder notifications without requiring you to continually check your schedule.
- **[Find and Request Open Shifts to Fill Coverage Gaps](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_open_shifts.htm&release=264.0.0&type=5)**  
    Browse eligible open shifts based on skills, territory, labor rules, and schedule, and request shifts from desktop or the Salesforce mobile app. The system automatically checks eligibility before a request is submitted, helping reduce the manual effort required to fill coverage gaps. Managers can review and approve or decline requests, while workers can track request status and view approved shifts alongside their regular schedule and time off.
- **[Track Schedule Adherence with Standard Reports and Dashboards](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_track_schedule_adherence_with_standard_reports_and_dashboards.htm&release=264.0.0&type=5)**  
    Use the ScheduleAdherenceSummary standard object to build reports and dashboards in Salesforce. Measure staff adherence without CRM Analytics dashboards or data feeds. The legacy Historical Adherence tab and CRM Analytics dashboard are retired.
- **[Access Intraday Management in Command Center for Service](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_access_intraday_management_in_command_center_for_service.htm&release=264.0.0&type=5)**  
    View the Intraday component and staffing grid directly in the Command Center for Service. Supervisors and planners can identify coverage gaps and adjust schedules without switching tabs. The legacy Intraday Management tab will be retired in Spring ’27.
- **[Dynamically Balance Service Resource Workloads in Real-Time with Intraday](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_dynamically_balance_service_resource_workloads_in_real_time_with_intraday.htm&release=264.0.0&type=5)**  
    Redistribute shift activities across intervals as workload volumes, service resource skills, fatigue levels, and operational priorities change. When demand or staffing availability changes unexpectedly, critical activities take priority and resources shift to where they're needed most. Activities are re-evaluated automatically, 24 hours a day, so workloads stay balanced.
- **[Boost Workforce Adherence with Automated Out-of-Adherence Alerts](https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_boost_workforce_adherence_with_automated_out_of_adherence_alerts.htm&release=264.0.0&type=5)**  
    Get alerted when a service resource's actual workforce management presence status differs from their scheduled status, so supervisors don't have to monitor availability manually. Use flows to send real-time alerts through Salesforce desktop notifications or private Slack channels. Alerts include the service resource's name, scheduled status, actual status, and timestamp, so supervisors and managers can resolve scheduling gaps.