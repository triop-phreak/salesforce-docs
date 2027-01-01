---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbcf25bb9bd825f79c8cfd7e401cf14a8bf3419142531d824408fb44b71ef959
title: Key Performance Indicators in Order Analysis Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_order_management_analytics_order_analysis_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_order_management_analytics_order_analysis_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0d3eed9b2909d140ba20df4ee24849d75e1dd23b0d4998227621bc6bef3999b
description: Learn the definitions and calculations of key metrics in the Order Analysis dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Order Analysis Dashboard

Learn the definitions and calculations of key metrics in the Order Analysis dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| metric | description | calculation |
| --- | --- | --- |
| Total Orders | Total number of processed orders in the selected period. | Count of orders where SalesOrder.FulfillmentPlan ≠ null. |
| Failed Orders | Orders that encountered fatal errors during fulfillment. | Orders with at least one FulfillmentStep.state = 'Fatally Failed'. |
| Delayed Orders | Orders not progressing within expected SLA timelines. | Based on comparison with task/milestone SLA thresholds. |
| Orders in Jeopardy | Orders at risk of missing SLA or deadlines. | Count of orders where any FulfillmentStep.JeopardyStatus = 'Overdue'. |
| Total Tasks | Total number of fulfillment steps (tasks) across all orders. | Count of FulfillmentStep records. |
| Failed Tasks | Tasks that failed during execution. | Count of FulfillmentStep.state = 'Fatally Failed'. |
| Tasks in Jeopardy | Tasks currently overdue or flagged as high-risk. | FulfillmentStep.JeopardyStatus = 'Overdue'. |
| Order Fulfillment Status | Current status of orders (e.g., Activated, In Progress, Failed). | Distribution by SalesOrder.OrderOrchestrationStatus. |
| Fulfillment Plan Status | State of fulfillment plans linked to orders. | Distribution of FulfillmentPlan.Status. |
| Task Type Distribution | Categorization of tasks by type (e.g., Manual, Auto). | Distribution of FulfillmentStep.Type. |
| Task Status Distribution | Status of tasks in the fulfillment process. | Distribution of FulfillmentStep.State where Type = 'Manual Task'. |
| Average Milestone Completion Time | Average time taken to complete milestones. | Aggregated time across all orchestration steps grouped by milestone. |
| Average Task Completion Time | Average time taken to complete fulfillment tasks. | ActualCompletionDate - ActualStartDate for each FulfillmentStep. |