---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0404d6f261ec707ac66d0298279dc885a5d49db96d153378538d9d0466cc5cb
title: Single-Click Widget Interactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_select_navigate_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_select_navigate_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86d65d7594310feacbf7c5806f55bc78f8383bf3eb222d7b70139419b53b52e3
description: Add single-click interactions to your dashboard widgets to curate data journeys for your users. You can change a static dashboard into a dynamic navigation experience that progressively reveals details. A single-click in an overview widget takes you directly to a detailed page, opens a lens for cohesive exploration, or starts a flow.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Single-Click Widget Interactions

Add single-click interactions to your dashboard widgets to curate data journeys for your users. You can change a static dashboard into a dynamic navigation experience that progressively reveals details. A single-click in an overview widget takes you directly to a detailed page, opens a lens for cohesive exploration, or starts a flow.

![A dashboard page containing a chart with overview data. Select a bar to navigate to the dashboard page with details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_interactions_use_case_1.png)

When you click a selection in an overview chart (1), it opens the details page with your selection applied (2).

![A dashboard page containing a chart with overview data. Select a box to navigate to a lens for exploration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_interactions_use_case_2.png)

Or your selection (1) opens a lens with filters applied for immediate navigation (2).

- **[Add a Dynamic Interaction to a Widget](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_configure_widget_interactions.htm&release=264.0.0&type=5)**  
    You can connect a user action to a dashboard action. For example, when you select a bar in an overview chart, a dashboard page with the details of the selection opens. You can create an interaction for a chart, container, image, number, repeater, table, and text widget.
- **[Build and Use Interactions to Navigate Through Product Data](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widget_select_and_navigate_journey.htm&release=264.0.0&type=5)**  
    You can add interactions to widgets to guide users through multiple levels of data. For example, start at a large scale, such as a country, and navigate a user through more granular areas, such as a business segment or account owner. You can also use this pattern to create longer, deeper flows, such as configuring a dimension to navigate by, or set a new product’s dashboard to open when you select a product. This example explains how to create a flow that shows the revenue for account owners who work in a specific part of a business, in the United States.
- **[Configure a Start a Flow Action](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_configure_start_flow_interation.htm&release=264.0.0&type=5)**  
    You can configure Start a Flow interactions for custom autolaunched or screen flows.