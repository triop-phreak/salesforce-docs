---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ccc10dba78f11b15f31f91e99eb47ba7d0b84df1313831f3b9fb0df1fe9e842
title: My Service Performance Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_insights_my_performance_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_insights_my_performance_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 529e943a573857e2f69a0ec34e55124998d60fe2659476fc7e2a6fae5f9a017b
description: Reps can use this dashboard to get a comprehensive view of their caseload. Spot high-level stats, such as total escalated cases, average time to close, percentage of first contact resolution by channel, and more.
products:
  - Service Cloud
release: "264"
---
# My Service Performance Dashboard

Reps can use this dashboard to get a comprehensive view of their caseload. Spot high-level stats, such as total escalated cases, average time to close, percentage of first contact resolution by channel, and more.

### Required Editions

## Cases Tab

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Filter KPIs by time period, case priority, and Service Reps.

  
| KPI | CALCULATION | formula |
| --- | --- | --- |
| Total cases | Total number of cases created. | COUNTD(If LEFT(\[User\].\[User\_Id\],15) = USERID15() then \[Case\].\[Case\_Id\] END) |
| Open cases | Total number of cases that remain open. | sum(If LEFT(\[User\].\[User\_Id\],15) = USERID15() then \[Open\_Cases\_clc\] END) |
| Total cases closed | Total number of cases closed. | If LEFT(\[User\].\[User\_Id\],15) = USERID15() then \[Case\].\[Case\_Id\] END |
| Total escalated cases | The total number of cases escalated. | If LEFT(\[User\].\[User\_Id\],15) = USERID15() then \[Case\].\[Case\_Id\] END |
| Avg time to close (Hrs) | The amount of time between when the case was created and when it was closed for the last time. Includes when cases are reopened, and excludes cases that re immediately closed upon opening. | AVG(if LEFT(\[User\].\[User\_Id\],15) = USERID15() then \[BH\_TimeToClose\_clc\]/(60\*60) END) |
| Avg time to first close (Hrs) | The amount of time between when the case was created and when it was closed for the first time. This total excludes cases that are immediately closed upon opening. | AVG(if LEFT(\[User\].\[User\_Id\],15) = USERID15() then \[BH\_TimeToFirstClose\_clc\]/(60\*60) END) |
| % First time resolution | The percent of cases that were closed with only one response, such as one email, voice call, or messaging session. | SUM(If LEFT(\[User\].\[User\_Id\],15) = USERID15() then \[FCR\_Flag\_clc\] END) / COUNTD(If LEFT(\[User\].\[User\_Id\],15) = USERID15() then \[Total\_Cases\_Closed\_clc\] END) |
| Cases by priority | Cases grouped by priority. |   |
| Cases by channel | Cases grouped by channel, such as email or voice calls. |   |

## Omni-Channel Tab

Quickly identify your  routing efficiency and performance across Omni-Channel routing and channels. Check on work volumes, accepted or declined work, average handle times, average wait time, Omni utilization, and more.

  
| ROUTING KPI | CALCULATION | formula |
| --- | --- | --- |
| Total work items | Total number of work items across all objects and channels, for support reps, excluding bots. | COUNTD(If LEFT(\[User\].\[User\_Id\],15) = USERID15() and \[Is\_Bot\_SI\_clc\] = 'No' THEN \[Agent\_Work\].\[Agent\_Work\_Id\] END) |
| Accepted work items | Offered work items that a support rep accepted. Percent of work items that were answered within a specified time frame, such as twenty seconds, excluding bots. | SUM(IF NOT ISNULL(\[Agent\_Work\].\[Accept\_Date\]) AND \[Is\_Bot\_SI\_clc\] = 'No' AND LEFT(\[User\].\[User\_Id\],15) = USERID15() THEN 1 ELSE 0 END) |
| Declined work items | The percentage of work that was assigned to support reps, but not accepted. | SUM(IF \[Agent\_Work\].\[Agent\_Work\_Status\] IN ('Declined', 'Unavailable') AND \[Is\_Bot\_SI\_clc\] = 'No' AND LEFT(\[User\].\[User\_Id\],15) = USERID15() THEN 1 ELSE 0 END) |
| Avg handle time (Min) | The amount of time a support rep spends on the work item until it's closed or until they close the browser tab (whichever comes first). | AVG(If LEFT(\[User\].\[User\_Id\],15) = USERID15() THEN \[Agent\_Work\].\[Handle\_Time\]/60 END) |
| Avg wait time (Hours) | The average time a customer waits for a response from a support rep. | AVG(\[Agent\_Work\].\[Speed\_To\_Answer\]/3600) |
| Avg speed to answer (Mins) | The average time a support rep takes to answer a query. | AVG(If LEFT(\[User\].\[User\_Id\],15) = USERID15() then \[Agent\_Work\].\[Speed\_To\_Answer\]/60 END) |
| Omni Utilization | The percentage of time support reps were actively engaged. | (SUM(If LEFT(\[User\].\[User Id\],15) = USERID15() then \[Total Online Duration\] end)-SUM(If LEFT(\[User\].\[User Id\],15) = USERID15() then \[Agent Service Presence\].\[Idle Duration\] end ))/SUM(If LEFT(\[User\].\[User Id\],15) = USERID15() then \[Total Online Duration\] end) |
| Avg handle time by channel | The amount of time a support rep spends on the work item per channel until it's closed or until they close the browser tab (whichever comes first). | SUM(If LEFT(\[User\].\[User Id\],15) = USERID15() then \[Agent Service Presence\].\[At Capacity Duration\] end)/SUM(If LEFT(\[User\].\[User Id\],15) = USERID15() then \[Total Online Duration\] end) |