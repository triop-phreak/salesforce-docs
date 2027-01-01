---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49baf31ccd7ab898763efc015b6026b4e5e2e381d20a8f4c55b7ef76cf072420
title: Omni-Channel Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_insights_dashboards_omnichannel.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_insights_dashboards_omnichannel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4ba53ff770d5e5afb5f5e3b52d56281fbe327b748c6c9133836fb8e79131e11
description: Quickly identify the routing efficiency and support rep performance across Omni-Channel routing and channels. Check on work volumes, accepted or declined work, average handle times, average wait time, routing effectiveness, and more.
products:
  - Service Cloud
release: "264"
---
# Omni-Channel Dashboard

Quickly identify the routing efficiency and support rep performance across Omni-Channel routing and channels. Check on work volumes, accepted or declined work, average handle times, average wait time, routing effectiveness, and more.

### Required Editions

Select from the filters to refine your view, and review the high-level statistics. In the charts, you can see work volume by channel, status, and effectiveness. You can see the overall work volume, average wait time, and explore queues and data. Lastly, use the Detail Table to drill into cases you’re interested in.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Filter KPIs by time period, case origin, queue, priority, agent, and contact response.

 
| ROUTING KPI | CALCULATION |
| --- | --- |
| Total work items | Total number of work items across all objects and channels, for support reps, excluding bots. |
| Accepted work | Offered work items that a support rep accepted. Percent of work items that were answered within a specified timeframe, such as twenty seconds, excluding bots. |
| Declined work | The percent of work that was assigned to support reps, but not accepted. |
| Avg wait time (Sec) | The average time a customer waits for a response from an agent. |
| Avg handle time (Min) | The amount of time a support rep spends on the work item until it's closed or until they close the browser tab (whichever comes first). |
| Service level | Service level is calculated as the percentage of inquiries that are answered within a specified timeframe, such as twenty or thirty seconds. |
| Cost to serve | The total cost to serve is based on an input value provided during setup for an estimate of the hourly cost for your support reps. This hourly rate is multiplied by the handle time to make up the total cost. |
| Work volume by channel | Total volume of work objects, such as cases or leads sorted by channels. You can see the volume for your specified channel. |
| Work volume by status | Total volume of work objects, such as cases or leads sorted by status. |
| Routing effectiveness | Work volume sorted by assignment to denote effectiveness. You can see which channels have reassigned work compared to other channels. |