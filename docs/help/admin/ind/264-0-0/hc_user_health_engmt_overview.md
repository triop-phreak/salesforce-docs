---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3e07e1961523495d0cb2b6119ee77970c9d73d38a6777c9fdbc540d35415f97
title: Use Health Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_health_engmt_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_health_engmt_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94945d6af7c034da8357a3ce302a5158a086d5cccff54420779e77c3c96daa59
description: As a healthcare marketer, use Health Engagement to create and manage outreach campaigns. The Patient and Member Outreach tools help you proactively engage and communicate with members so that they are more involved in their care journey.
products:
  - Health
release: "264"
---
# Use Health Engagement

As a healthcare marketer, use Health Engagement to create and manage outreach campaigns. The Patient and Member Outreach tools help you proactively engage and communicate with members so that they are more involved in their care journey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

Patient and Member Outreach tools such as the Care Gap Closure Outreach Template make it easy to keep your members educated and engaged. Let's take a look at the predefined components that are available with this outbound engagement template.

- Care Gap Closure Segment that segments records from the Unified Individual HECG DMO with at least one open care gap and a care gap target resolution date that’s within 14 days from the current date.
- Care Gap Data Graph that joins data from the Unified Individual HECG DMO and other related DMOs to get details to include in the outreach emails for care gap closure.
- Care Gap Closure Identity Resolution that creates a unified profile of the member based on the member 360 data.
- Unify Health Risk Details batch data transform that joins Health Risk Evaluation, Health Risk Evaluation Detail, and Health Risk Evaluation Outcome to create Unified Health Risk Details.
- Health Engagement: Close Care Gaps flow that verifies the unified individual and care gap details, sends the email and SMS reminders, and takes actions based on the member's response.
- Email and SMS templates that are personalized for each member using the data graph merge fields.

You can customize these components as per your business requirements.

- **[Create and Manage Outreach Campaign for Care Gap Closure](https://help.salesforce.com/s/articleView?id=ind.hc_user_health_engmt_create_campaign_care_gap_closure.htm&release=264.0.0&type=5)**  
    Use the Care Gap Closure Outreach Template to create a campaign that automatically sends personalized communication to members with one or more open care gaps. When a member receives an email, SMS, or both, they are reminded to complete their outstanding care tasks and close their care gaps.
- **[View Care Gap Closure Analytics](https://help.salesforce.com/s/articleView?id=ind.hc_user_health_engmt_view_analytics_dashboard.htm&release=264.0.0&type=5)**  
    See whether care gap campaigns closed gaps and where members still need follow-up, using Care Gap Closure Analytics dashboard. Review closure rate, average time to close, manual intervention rate, and touches per closure. Filter by plan type and health condition, compare campaigns, and use geographic heatmaps to improve Centers for Medicare & Medicaid Services (CMS) Stars and Healthcare Effectiveness Data and Information Set (HEDIS) reporting.