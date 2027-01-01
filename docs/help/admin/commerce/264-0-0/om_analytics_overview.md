---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 372c6e7fee3f17552ad3894d86521d92fb8a123b576f54a84cb1078b33631b38
title: Order Management Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_analytics_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_analytics_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f456e2e6d5163c45d0a49df071068d8582d577b859dde857fbeaa8201df8c3d
description: The Order Management Analytics dashboard provides key metrics across the order fulfillment lifecycle. Use AI-generated insights to enhance decision making for your order management operations with real-time, unified data. Create data streams to bring Order Management data into Data 360. Then connect your Data 360 license to Order Management to create calculated insights for order fulfillment performance.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Management Analytics

The Order Management Analytics dashboard provides key metrics across the order fulfillment lifecycle. Use AI-generated insights to enhance decision making for your order management operations with real-time, unified data. Create data streams to bring Order Management data into Data 360. Then connect your Data 360 license to Order Management to create calculated insights for order fulfillment performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The dashboard has two tabs:

- Orders - Monitor active orders in flight, stuck orders, revenue at risk, cancellations, and returns across your fulfillment network, with breakdowns by location, status, and root cause.
- Processing Fulfillment Time - View AI-powered calculated insights and pinpoint locations that require operational review to enhance efficiency and order fulfillment performance.

Before using Order Management Analytics, confirm that your org has these prerequisites:

- [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5), [set up an admin user](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&language=en_US&type=5), and [connect the source Salesforce org to Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US&type=5).
- For B2B Commerce stores, [Set Up Data 360 for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&type=5&language=en_US) and [Enable Einstein Generative AI and Agents for B2B and D2C Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping_enable.htm&type=5&language=en_US).
- For B2C Commerce storefronts, [Provision a B2C Commerce Connection](https://help.salesforce.com/s/articleView?id=commerce.om_provision_a_b2c_commerce_connection.htm&type=5&language=en_US) and then set up a [B2C Commerce Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_commerce_cloud_connector.htm&type=5&language=en_US). Then [Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_enable_einstein_ai.htm&type=5&language=en_US).

The Order Management Analytics dashboard and calculated insights are available if you have Data 360 provisioned with an OM Growth license. Data 360 and Einstein Generative AI power calculated insights.

To get AI-powered calculated insights, set up a data stream between Order Management and Data 360 by using convenient data kits. See [Share Data Using Order Management File-Based Data Kits](https://help.salesforce.com/s/articleView?id=commerce.om_share_data_using_om_data_kits.htm&type=5&language=en_US). Then you can turn on the connection between Data 360 and Order Management to access the dashboard and calculated insights. See [Enable Order Management Analytics](https://help.salesforce.com/s/articleView?id=commerce.om_analytics_connect_data360.htm&release=264.0.0&type=5 "Connect your org’s Data 360 license to Order Management to access the Analytics dashboard and create and view calculated insights."). To refresh the data on your dashboard, visit calculated insights in Data 360 and republish.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_important.png)

Important If daily insights fail to generate, the system defaults to the most recent generated insight. This behavior can lead to discrepancies between AI Insights and the dashboard data.

![Order Management analytics page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/OM_analytics_dashboard.png)

- **[Enable Order Management Analytics](https://help.salesforce.com/s/articleView?id=commerce.om_analytics_connect_data360.htm&release=264.0.0&type=5)**  
    Connect your org’s Data 360 license to Order Management to access the Analytics dashboard and create and view calculated insights.
- **[Agentforce Proactive Fulfillment Alerts](https://help.salesforce.com/s/articleView?id=commerce.om_proactive_alerts.htm&release=264.0.0&type=5)**  
    Stay ahead of supply chain volatility by transforming insights from the Analytics Dashboard into actionable recommendations. Agentforce continuously monitors fulfillment orders and triggers proactive alerts when it detects fulfillment risks by evaluating real-time disruptions like weather alerts and operational inefficiencies, such as processing delays, workflow or lay out issues. Use these recommendations to trigger autolaunched flows so that Agentforce can temporarily exclude specific locations and reroute existing allocated orders or update the processing time of slower locations to mitigate delays before they affect the customer experience.
- **[Order Analytics](https://help.salesforce.com/s/articleView?id=commerce.om_order_analytics.htm&release=264.0.0&type=5)**  
    The Order Analytics dashboard gives you real-time visibility into active order workflows, delays, and financial risk across your fulfillment network. It brings together summary metrics, status breakdowns by fulfillment location, and root-cause analysis for cancellations and returns, so your team can act on order delays and reduce lost revenue.
- **[Enable Slack Notifications for Order Management Analytics](https://help.salesforce.com/s/articleView?id=commerce.om_enable_slack_notifications_for_insights_and_recommendations.htm&release=264.0.0&type=5)**  
    Act on insights and recommendations directly from Slack. The Salesforce Order Management app delivers at-risk location notifications to your designated Slack channel.