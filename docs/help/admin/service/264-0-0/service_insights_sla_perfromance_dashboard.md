---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4398e29a74445ec129abb7cb5227a9830d1dac2c1245388da836995b303e44d
title: SLA (Service-Level Agreement) Performance Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_insights_sla_perfromance_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_insights_sla_perfromance_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36df7090cdfb06d81d224e1091cfde9fa22316e07f3fd76afc573c6c387de3ff
description: Track SLA compliance across your support operations and pinpoint teams or case types struggling to meet targets. Monitor overall, first-response, and resolution performance. Analyze breach patterns by milestone type and identify coaching opportunities.
products:
  - Service Cloud
release: "264"
---
# SLA (Service-Level Agreement) Performance Dashboard

Track SLA compliance across your support operations and pinpoint teams or case types struggling to meet targets. Monitor overall, first-response, and resolution performance. Analyze breach patterns by milestone type and identify coaching opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Apply filters to focus on specific products, case types, severities, owners, or time periods. Charts show SLA compliance rates, breach counts by milestone type, and performance comparisons across teams. Metrics break down by case type and severity so you can spot trends. The detailed table surfaces individual breach milestones for deeper investigation and root-cause analysis.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note To view SLA Performance data, enable SLA Analytics during Service Insights setup and deploy Case Milestone and Case Milestone Type data.

 
| SLA performance KPI | Calculation |
| --- | --- |
| Overall SLA Compliance | The percentage of completed case milestones that were completed on or before their target date and time. |
| First Response Compliance | The percentage of completed First Response milestones that were completed on or before their target date and time. |
| Resolution Compliance | The percentage of completed Resolve Within milestones that were completed on or before their target date and time. |
| Total Breaches | The number of case milestones that violated their SLA target. |
| First Response Breaches | The number of violated milestones with the First Response milestone type. |
| Resolution Breaches | The number of violated milestones with the Resolve Within milestone type. |
| Follow-Up Breaches | The number of violated milestones with the Follow Up milestone type. |
| Periodic Update Breaches | The number of violated milestones with the Periodic Update milestone type. |
| Team Compliance Rate | The percentage of completed milestones that were completed on or before their target date and time for a selected team or owner. |