---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f34955a073fc4ceb178de4131abf3eebdcfc8bdf8075e765ad935dc33574867b
title: Tableau user engagement
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e58eb867826f3fd5e93069424aa66b9f332afd3be1996d0c6096b6ab1f249bdb
description: Blueprint guidance on measuring direct and indirect user engagement such as logins and subscriptions.
---
[Skip to main content](#main-content)

# Tableau user engagement

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Engagement is a measure of user behaviour, both direct and indirect. Direct engagement includes viewing and interacting with a dashboard, connecting to a data source and web authoring. Indirect engagement includes subscriptions and alerts that are delivered to a user. Tableau Server deployments will use the Tableau Server Repository to [create custom views](https://help.tableau.com/current/server/en-gb/adminview_postgres.htm) with [Tableau Server insights](https://github.com/tableau/community-tableau-server-insights). Tableau Cloud site admins have access to curated data sources called [Admin Insights](https://help.tableau.com/current/online/en-gb/adminview_insights.htm).

### Login frequency

How many times have users logged in? (Monthly) – To measure user engagement, you should start by quantifying the number of logins, users who logged in once and didn’t return, and users who never logged in. If twelve users have logged in once and didn’t return, you should determine why. Use TS events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bar chart displays the frequency of logins, with the majority of users logging in once.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_user_engagement.png)

### Days since last login

Is the use of content becoming habitual? (Monthly) – Quantifying the number of days since last login is a good indicator of whether users are in Tableau. For example, with 4,065 users logging in to Tableau from 0-49 days, use of Tableau is high. This can be especially useful if HR data is joined to view engagement within a department or team. Use TS Users in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bar chart visually represents the frequency of logins over time, with a notable concentration within the first 50 days.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_user_engagement_1.png)

### Subscriptions & alerts

Are subscriptions and alerts being sent to users? (Monthly) – It’s important to consider the direct (publish, view and interact) and indirect (subscriptions and alerts) activity on Tableau. Even if users are not interacting directly with content, they may be receiving emails from subscriptions and alerts, and this can be quantified by filtering on the Send subscription... and Send data driven alert... events. Use TS events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A horizontal bar chart displays the number of subscriptions and alerts subscribed to by a list of users.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_user_engagement_3.png)

### Community engagement

Are users finding the support they need? Quantifying user engagement data from your internal Tableau community can help surface recurring questions and overall adoption issues. In this example, we’ll dive into measuring the impact of a Data Doctor programme within an internal community.

Popular metrics include the number of Data Doctor appointments over a period of time and the percentage of returning peers who ask questions, together giving a baseline to the quantity and focus of your users' issues. Other metrics can include growth of the Data Doctor or Tableau Champions team, or the number of Tableau Days attendees.

![Community Engagement Metrics](/tableau/current/en-gb/blueprint/en-gb/Img/bp_community_engagement_metrics.jpg)