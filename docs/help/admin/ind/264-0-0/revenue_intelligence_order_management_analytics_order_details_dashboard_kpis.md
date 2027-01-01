---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e91a113e3acd27ee183075fc35b2fa2592c89736d26c99844b9864056bcb0fff
title: Key Performance Indicators in Order Details Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_order_management_analytics_order_details_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_order_management_analytics_order_details_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21d6bce6b663dfd647b57e3695dfc145f68f5fa1c6c2a0cb484731e0b544b8e6
description: Learn the definitions and calculations of key metrics in the Order Details dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Order Details Dashboard

Learn the definitions and calculations of key metrics in the Order Details dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| metric | description | calculation |
| --- | --- | --- |
| #Days Since Open | Number of days since an order was initiated. | Current Date - SalesOrder.StartDate. |
| Order Due In | Remaining time until order’s expected delivery. | ExpectedCompletionDate - Current Date. |
| #Milestones Pending | Incomplete milestones in the order fulfillment plan. | Count where ItemType = 'Milestone' and State = 'Pending'. |
| Tasks Pending | Number of unexecuted tasks for an order. | Count of FulfillmentStep with StepType = 'Task' and State = 'Pending'. |
| Expected Time of Completion | Average time to complete pending transaction based on historical data | Based on historical average task/milestone durations. |