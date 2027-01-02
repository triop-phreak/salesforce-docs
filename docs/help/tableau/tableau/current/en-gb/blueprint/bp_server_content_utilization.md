---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb0936a69de1b78bd020d6e1d4b2e3d07ec7c6c61929b297859c658d4a4ff3c5
title: Tableau content utilisation
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88cdae58f4d910fb7bb362a7ac81595d2571204082581f447506517e97b2441e
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[Skip to main content](#main-content)

# Tableau content utilisation

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Utilisation is the effective use of the data visualisations for business decisions, but the complete picture cannot be told through traffic to views alone. When viewing this data, put it in the context of your expected audience size that was documented on the Use cases tab of the [Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx). Tableau Server deployments will use the Tableau Server Repository to [create custom views](https://help.tableau.com/current/server/en-gb/adminview_postgres.htm) with [Tableau Server insights](https://github.com/tableau/community-tableau-server-insights). Tableau Cloud site admins have access to curated data sources called [Admin Insights](https://help.tableau.com/current/online/en-gb/adminview_insights.htm).

For example, if a published data source has an audience of 500 users who should use it at least once a day, then we would expect the Traffic to views dashboard to show approximately 10,000 views in a month (20 business days \* 500 users). Now, if 250 people view the dashboard 2 times a day, then you’re at 50% engagement and that’s your cue to understand whether the information is relevant, there is a skills gap, or half the audience doesn’t realise that such a dashboard that will help them do their job even exists.

For content published to Tableau Server, individual content creators can see utilisation for their content in the sparkline tooltip by hovering over the workbook’s thumbnail or selecting Who has seen this view from the menu. In Tableau Cloud, you can understand who has accessed a viz by using the TS events Admin Insights data source. For more information about Tableau Cloud Admin Insights, see [Explore the data sources](https://help.tableau.com/current/online/en-gb/adminview_insights.htm#explore-the-data-sources).

![A tooltip showing content utilisation.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_server_content_utilization_272x170.png) ![The Who Has Seen This View menu option to view content utilisation.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_server_content_utilization_1_257x164.png)

Content utilisation

1. Within a site or project, what is the view traffic? (Monthly) – Understanding the usage trend for a site and project will help you understand growth or whether additional community activities can educate users on available content. Below, you can see traffic in the project represented in red has dropped off dramatically, while the remaining colours at the bottom are flat. Use TS events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A line chart displays view traffic by project over six months.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_server_content_utilization_2.png)

1. What is the view traffic in the last 180 days vs 30 days? (Monthly) – Low traffic views should be reviewed and archived based on an activity threshold within a given time period. If content is published but not viewed, it is consuming system resources and potentially making it harder for users to locate more relevant content. In the example below, only three dashboards (orange) have had been accessed in the last 30 days. Use TS content in Tableau Server insights. Note: Tableau Cloud Admin Insights includes 90 days of data. For Tableau Cloud, you should measure Views Accessed in Last 90 vs 30 days using TS Events.

![A horizontal bar chart displays the number of views in the past 180 and 30 days.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_server_content_utilization_3.png)

1. What is a workbook’s audience size relative to access events? (Monthly) – When identifying use cases for new content, you should estimate the audience size for a particular workbook. By comparing the distinct count of consumers to the number of access events, you can understand the impact of content. Content in the lower left (low audience/low traffic) should be reviewed and removed if it is no longer useful. Use TS events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bubble chart that visualises the relationship between audience and views.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_server_content_utilization_4_318x255.png)

1. What is a data source’s audience size relative to access events? (Monthly) – Similar to the previous example, when identifying use cases for new content, you should estimate the audience size for a particular data source. By comparing the distinct count of consumers to the number of access events, you can understand the impact of content. Content in the lower left (low audience/low traffic) should be reviewed and removed if it is no longer useful. Use TS events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bubble chart visually represents the connection between audience and data source access.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_server_content_utilization_5_304x284.png)

1. Who is creating/owning content? (Monthly) – Users who create and share content are putting your organisation’s modern analytics vision into practice. To understand who is publishing to Tableau, review project, workbook and certified and uncertified data source owners. Use TS Users in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bar chart displays the count of owned projects, workbooks, certified data sources and data sources for each user.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_server_content_utilization_6.png)