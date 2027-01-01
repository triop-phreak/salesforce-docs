---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9883d1ca57dac374bdfe1e4850e59433e141d1e08e4897c27b9cbe7034505e65
title: Sales Analytics Team Activities Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_dashboard_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_dashboard_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89a7c2a06ae5153e5769b88202b3e27515c1d61128ba7ca4f9c1158dfe6181e3
description: See what your team’s been doing to keep on top of opportunities. Look at their total, completed, and overdue tasks and review each member’s calls, events, emails, and tasks.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Team Activities Dashboard

See what your team’s been doing to keep on top of opportunities. Look at their total, completed, and overdue tasks and review each member’s calls, events, emails, and tasks.

![Sales Analytics team activities dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_activities2.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Multi Org Sales Analytics Version Only. Use the **Data Source** menu to select the org data to view in the dashboard.

![The Multi Org Sales Company Overview dashboard showing Data Source menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_multi_org_sales_dashboard_detail.png)

## Default Behavior and Recommended Options

Measure team and individual activity based on Salesforce tasks and events data. Start by looking at total, completed, and overdue tasks for your entire team. Select team members in the panel on the left (1) to see their individual activities and review their calls, events, emails, and tasks. Also see how their level of activity compares to the team average.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The dashboard does not yet support Einstein Activity Capture.

## Wizard and Other Setup Options

View As filter. If Salesforce is set up to use the Salesforce Forecasting feature in Sales Cloud, the filter shows forecast usernames. If your org doesn’t use forecasting, filter shows role developer names. In either case, pipe rolls up to the selected user. If your org doesn’t use Salesforce role hierarchy, this filter does not appear.

## Datasets Used

Activities.

## KPI Calculations

Top Section (2)

- Total Activities. Total number of activities with due date in the selected period.
- Total Activities comparison. (Total activities for selected user - Total activities) / Total activities.
- Completed Activities. Total number of activities marked as complete based on due date in the selected period. If the event date is in the past, events are marked as complete.
- Completed Activities comparison. Completed activities for the selected user - Completed activities total / Completed activities total.
- Overdue Activities. Total count of any activity that is overdue. Includes tasks not marked as complete with due dates are in the past.

Middle and Lower Sections (3)

- Calls. Number of tasks of type _call_ with due date in selected period.
- Calls by Week. Number of calls per week with due date in selected period.
- Calls vs. Team Avg. Number of calls for selected user compared with average number for team. Team is made up of activity owners who roll up to user selected in **View As** filter or user selected in **Activity Owner** filter.
- Inbound Calls. Number of inbound calls based on Call Type field in the standard Tasks object
- Outbound Calls. Number of outbound calls based on Call Type field in the standard Tasks object.
- Emails. Number of tasks of type _email_ with due date in selected period.
- Emails by Week. Number of emails per week with due date in selected period.
- Emails vs. Team Avg. Number of emails for selected user compared with average number for team. Team is made up of activity owners who roll up to user selected in **View As** filter or user selected in **Activity Owner** filter.
- High Priority emails. Number of high-priority emails based on standard Tasks object Priority field.
- Normal Priority emails. Number of normal emails based on standard Tasks object Priority field.
- Events. Number of events with due date in selected period.
- Events by Week. Number of events per week with due date in selected period.
- Events vs Team Avg. Number of events for selected user compared with average number for team. Team is made up of activity owners who roll up to user selected in **View As** filter or user selected in **Activity Owner** filter.
- Complete events. Number of events marked closed.
- Open events. Number of future events within the selected period.
- Tasks. Number of open tasks due in the selected period, including overdue tasks.
- Tasks by Week. Number of tasks per week with due date in selected period.
- Tasks vs. Team Avg. Number of tasks for selected user compared with average number for team. Team is made up of activity owners who roll up to user selected in **View As** filter or user selected in **Activity Owner** filter.
- Complete tasks. Number of tasks marked closed.
- Open tasks. Number of future events in the selected period.