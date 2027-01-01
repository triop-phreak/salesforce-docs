---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b1e51ca389066f8686837500ee526d97f6d2f267c87f8d21e84d2df6b079002
title: Service Intelligence Agent Performance Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_intelligence_dashboards_agent_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_intelligence_dashboards_agent_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2134ff9640c42ff4eb6426f5c9d9670a7efc8fec94b38a26c5e07d2d4a05d54b
description: See a high-level view of your service team’s performance. Review stats, such as average support rep CSAT, average time to close, average speed to answer, average handle time, and more.
products:
  - Service Cloud
release: "264"
---
# Service Intelligence Agent Performance Dashboard

See a high-level view of your service team’s performance. Review stats, such as average support rep CSAT, average time to close, average speed to answer, average handle time, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

In the Agent Performance tab, you can see details about support reps (1). Select from the filters to refine your view (2), and review the high-level statistics (3). In the charts, you can see average support rep time to close and support rep handle time (4). Lastly, understand support rep case volume and support rep CSAT (5).

![Shows the various parts of the dashboard, including filters, tabs, charts and tables.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/service_intelligence/serv_intel_cases_agents.png)

 
| Support rep KPI | CALCULATION |
| --- | --- |
| Total cases | The total number of cases created. |
| Total cases closed | The total number of cases closed. |
| Total work items | Total number of work items across all objects and channels, for support reps, excluding bots. |
| Accepted work items | Offered work items that a support rep accepted. Percentage of work items that were answered within a specified timeframe, such as twenty seconds, excluding bots. |
| Declined work | The percent of work that was assigned to support reps, but not accepted. |
| Omni utilization | The percent of support rep online time where they’re engaged in support rep work. |
| Max omni utilization | The percent of support rep online time where they meet one hundred percent capacity of Agent Work volume. |
| Avg time to close (Hours) | The amount of time between when the case was created and when it was closed for the last time. This total includes cases that are reopened, and excludes cases that are immediately closed upon opening. |
| Avg handle time | The amount of time a support rep spends on the work item until it's closed or until they close the browser tab (whichever comes first). Handle time is calculated as the duration between the support rep accepting the Omni-Channel work item and closing it in the console. |
| Support rep work volume | Total volume of work objects, such as cases or leads sorted by support rep. |
| Avg Speed to answer work item by support rep (Sec) | The speed at which support reps answered inquiries (in seconds), averaged. |
| % Work item SLA met by support rep | The percentage of routed Agent Work items that met the specified SLA target, such as thirty seconds. |
| % First contact resolution | The percent of cases that were closed within one response, such as one email, voice call, or messaging session. |
| Support rep time to close (Hrs) | Support reps grouped by time to close. You can filter by longest or shortest time to close. |
| Case escalations | The total number of cases escalated by support reps. |
| Avg support rep CSAT | The aggregated CSAT score, grouped by support reps. You can sort by highest and lowest. |