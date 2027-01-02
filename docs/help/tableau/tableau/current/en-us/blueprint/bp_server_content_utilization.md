---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 432e58630dc6841559f60e6a640b01f03ddfe5316e40a5a330a5f6067b30d600
title: Tableau Content Utilization
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4eb1313bb86c27d892eb4ee2714b65c6f92b0105c3915c58629e2ee60034068
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[Skip to main content](#main-content)

# Tableau Content Utilization

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Utilization is the effective use of the data visualizations for business decisions but the complete picture cannot be told through Traffic to Views alone. When viewing this data, put it in the context of your expected audience size that was documented on the Use Cases tab of the [Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx). Tableau Server deployments will use the Tableau Server Repository to [create custom views](https://help.tableau.com/current/server/en-us/adminview_postgres.htm) with [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Tableau Cloud Site Admins have access to curated data sources called [Admin Insights](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

For example, if a Published Data Source has an audience of 500 users who should use it at least once a day, then we would expect the Traffic to Views dashboard to show approximately 10,000 views in a month (20 business days \* 500 users). Now, if 250 people view the dashboard 2 times a day, then you're at 50% engagement and that's your cue to understand whether the information is relevant, there is a skills gap, or half the audience doesn't realize that such a dashboard that will help them do their job even exists.

For content published to Tableau Server, individual content creators can see utilization for their content in the sparkline tooltip by hovering over the workbook's thumbnail or selecting Who Has Seen This View from the menu. In Tableau Cloud, you can understand who has accessed a viz by using the TS Events Admin Insights data source. For more information about Tableau Cloud Admin Insights, see [Explore the Data Sources](https://help.tableau.com/current/online/en-us/adminview_insights.htm#explore-the-data-sources).

![A tooltip showing content utilization.](/tableau/current/en-us/blueprint/en-us/Img/bp_server_content_utilization_272x170.png)        ![The Who Has Seen This View menu option to view content utilization.](/tableau/current/en-us/blueprint/en-us/Img/bp_server_content_utilization_1_257x164.png)

Content Utilization

1. Within a site or project, what is the view traffic? (Monthly) — Understanding the usage trend for a site and project will help you understand growth or whether additional community activities can educate users on available content. Below, you can see traffic in the project represented in red has dropped off dramatically, while the remaining colors at the bottom are flat. Use TS Events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A line chart displays view traffic by project over six months.](/tableau/current/en-us/blueprint/en-us/Img/bp_server_content_utilization_2.png)

1. What is view traffic in last 180 days vs 30 Days? (Monthly) — Low traffic views should be reviewed and archived based on activity threshold within a time period. If content is published but not viewed, it is consuming system resources and potentially making it harder for users to locate more relevant content. In the example below, only three dashboards (orange) have had been accessed in the last 30 days.  Use TS Content in Tableau Server Insights. Note: Tableau Cloud Admin Insights includes 90 days of data. For Tableau Cloud, you should measure Views Accessed in Last 90 vs 30 days using TS Events.

![A horizontal bar chart displays the number of views in the past 180 and 30 days.](/tableau/current/en-us/blueprint/en-us/Img/bp_server_content_utilization_3.png)

1. What is a workbook's audience size relative to access events? (Monthly) — When identifying use cases for new content, you should estimate the audience size for a particular workbook. By comparing the distinct count of consumers to the number of access events, you can understand the impact of content. Content in the lower left (low audience/low traffic) should be reviewed and removed if it is no longer useful. Use TS Events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bubble chart that visualizes the relationship between audience and views.](/tableau/current/en-us/blueprint/en-us/Img/bp_server_content_utilization_4_318x255.png)

1. What is a data source's audience size relative to access events? (Monthly) — Similar to the previous example, when identifying use cases for new content, you should estimate the audience size for a particular data source. By comparing the distinct count of consumers to the number of access events, you can understand the impact of content. Content in the lower left (low audience/low traffic) should be reviewed and removed if it is no longer useful. Use TS Events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bubble chart visually represents the connection between audience and data source access.](/tableau/current/en-us/blueprint/en-us/Img/bp_server_content_utilization_5_304x284.png)

1. Who is creating/owning content? (Monthly) — Users who create and share content are putting your organization's modern analytics vision into practice. To understand who is publishing to Tableau, review project, workbook, and certified and uncertified data source owners. Use TS Users in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bar chart displays the count of owned projects, workbooks, certified data sources, and data sources for each user.](/tableau/current/en-us/blueprint/en-us/Img/bp_server_content_utilization_6.png)