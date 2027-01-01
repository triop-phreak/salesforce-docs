---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b97212cd1461c524052acfe5fb22ebfc407f6361fd42c452134f09229c7c4b26
title: Order Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_order_management_analytics_order_analysis_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_order_management_analytics_order_analysis_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5bb47cac499b5f37aceb244d1da0297d4e5585dbe1f2360f4aec402ef60f569
description: Use the Order Analysis dashboard to gain real-time insights into order processing performance. Fulfillment operators can monitor critical KPIs, analyze order and task statuses, and investigate individual orders to ensure timely delivery.
products:
  - Revenue Cloud
release: "264"
---
# Order Analysis

Use the Order Analysis dashboard to gain real-time insights into order processing performance. Fulfillment operators can monitor critical KPIs, analyze order and task statuses, and investigate individual orders to ensure timely delivery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

Filter the data in this dashboard by Account Name, Product Name, Order Start Date, and Time Period to gain a personalized and focused view of order fulfillment performance.

- The Overall KPIs section in both the Orders and Tasks tabs highlights critical metrics including total orders or tasks, failed orders or tasks, and those in jeopardy. These KPIs provide a high-level snapshot of the operational health of the fulfillment process, helping teams act quickly on potential issues.
- The Order and Task Analysis section includes visual charts that display order distribution by order status and task distribution by task status. This helps fulfillment teams identify process bottlenecks, track task execution, and monitor real-time status across the fulfillment lifecycle.
- In the Milestone Analysis section, the Order Distribution by Milestone Reached chart visualizes how orders are progressing through fulfillment milestones. Users can sort this chart by step type (e.g., Manual, System) to better understand where delays or issues may be occurring.
- The Order Distribution Table provides a detailed view of individual orders. For each order number, it lists the associated fulfillment steps, jeopardy status, step state, and type. This table allows fulfillment operators to track specific order progress and identify exceptions or delays at a granular level.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A fulfillment manager notices a spike in Orders in Jeopardy and uses the dashboard to drill into affected milestones, identify delays, and reallocate resources to minimize fallout.

- **[Key Performance Indicators in Order Analysis Dashboard](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_order_management_analytics_order_analysis_dashboard_kpis.htm&release=264.0.0&type=5)**  
    Learn the definitions and calculations of key metrics in the Order Analysis dashboard.