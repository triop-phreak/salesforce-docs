---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48a9d16264a61d0e27bf3a761d1f7e5caa1f6f2e0d4daf76b8d167ccdc47178e
title: Service Rep Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_insights_dashboards_service_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_insights_dashboards_service_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 853cbd056b8889655db201f1afb65fd1b92331649b1a373c5e4f86aa7b0c76d7
description: Get a comprehensive view of your service team’s caseload. Spot high-level stats, such as total escalated cases, average time to close, percentage of first contact resolution, customer satisfaction scores (CSAT) by channel, and more.
products:
  - Service Cloud
release: "264"
---
# Service Rep Dashboard

Get a comprehensive view of your service team’s caseload. Spot high-level stats, such as total escalated cases, average time to close, percentage of first contact resolution, customer satisfaction scores (CSAT) by channel, and more.

### Required Editions

## Cases Tab

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Filter KPIs by time period, case priority, and Service Reps.

 
| KPI | CALCULATION |
| --- | --- |
| Total cases | Total number of cases created. |
| Open cases | Total number of cases that remain open. |
| Total cases closed | Total number of cases closed. |
| Total escalated cases | The total number of cases escalated. |
| Avg time to close (Hrs) | The amount of time between when the case was created and when it was closed for the last time. Includes when cases are reopened, and excludes cases that are immediately closed upon opening. |
| Avg time to first close (Hrs) | The amount of time between when the case was created and when it was closed for the first time. This total excludes cases that are immediately closed upon opening. |
| % First time resolution | The percent of cases that were closed with only one response, such as one email, voice call, or messaging session. |
| Cases by priority | Cases grouped by priority. |
| Case volume by origin | The number of cases received for a specific channel or during a specific time period. |
| Case volume trendline | See case trends over time. Filter by day, week, or month. |
| Case details | Deep dive into the details for each case. |
| Cases by status | Cases grouped by status, such as new or closed. |
| Cases by channel | Cases grouped by channel, such as email or voice calls. |
| Cost | Cost per case based on an input value provided during setup for an estimated hourly cost for your service reps. |

## Omni-Channel Tab

Quickly identify the routing efficiency and support rep performance across Omni-Channel routing and channels. Check on work volumes, accepted or declined work, average handle times, average wait time, Omni utilization, and more.

 
| ROUTING KPI | CALCULATION |
| --- | --- |
| Total work items | Total number of work items across all objects and channels, for support reps, excluding bots. |
| Accepted work items | Offered work items that a support rep accepted. Percent of work items that were answered within a specified timeframe, such as twenty seconds, excluding bots. |
| Declined work items | The percentage of work that was assigned to support reps, but not accepted. |
| Avg handle time (Min) | The amount of time a support rep spends on the work item until it's closed or until they close the browser tab (whichever comes first). |
| Avg wait time (Hours) | The average time a customer waits for a response from a support rep. |
| Avg speed to answer (Sec) | The average time a support rep takes to answer a query. |
| Max Omni Utilization | The maximum usage of support reps in a single period of time. For example, Cyber Monday might be a maximum usage event. |
| Omni Utilization | The percentage of time support reps were actively engaged. |
| Work volume by channel | Total volume of work objects, such as cases or leads sorted by channels. You can see the volume for your specified channel. |
| Work volume by status | Total volume of work objects, such as cases or leads sorted by status. |