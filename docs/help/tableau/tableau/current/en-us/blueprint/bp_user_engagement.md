---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11e28ca32c8fc8a08444bb6b14ee7f944c16ac657de97f1d11f02ec18cb33416
title: Tableau User Engagement
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1e23908e7d39cd58322c9ee2d5aa62fa57799a632d330697cc05ff4ac20172a
description: Blueprint guidance on measuring direct and indirect user engagement such as logins and subscriptions.
---
[Skip to main content](#main-content)

# Tableau User Engagement

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Engagement is a measure of user behavior, both direct and indirect. Direct engagement includes viewing and interacting with a dashboard, connecting to a data source, and web authoring. Indirect engagement includes subscriptions and alerts that are delivered to a user. Tableau Server deployments will use the Tableau Server Repository to [create custom views](https://help.tableau.com/current/server/en-us/adminview_postgres.htm) with [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Tableau Cloud Site Admins have access to curated data sources called [Admin Insights](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Login Frequency

How many times have users logged in? (Monthly) — To measure user engagement, you should start by quantifying the number of logins, users who login once and didn't return, and users who never logged in. If twelve users have logged in once and didn't return, you should determine why. Use TS Events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bar chart displays the frequency of logins, with the majority of users logging in once.](/tableau/current/en-us/blueprint/en-us/Img/bp_user_engagement.png)

### Days Since Last Login

Is the use of content becoming habitual? (Monthly) — Quantifying the number of days since last login is a good indicator of whether users are in Tableau. For example, with 4,065 users logging in to Tableau from 0-49 days, use of Tableau is high. This can be especially useful if HR data is joined to view engagement within a department or team.  Use TS Users in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A bar chart visually represents the frequency of logins over time, with a notable concentration within the first 50 days.](/tableau/current/en-us/blueprint/en-us/Img/bp_user_engagement_1.png)

### Subscriptions & Alerts

Are subscriptions and alerts being sent to users? (Monthly) — It's important to consider the direct (publish, view, and interact) and indirect (subscriptions and alerts) activity on Tableau. Even if users are not interacting directly with content, they may be receiving emails from subscriptions and alerts, and this can be quantified by filtering on the Send Subscription... and Send Data Driven Alert... events.  Use TS Events in both Tableau Server Insights and Tableau Cloud Admin Insights.

![A horizontal bar chart displays the number of subscriptions and alerts subscribed to by a list of users.](/tableau/current/en-us/blueprint/en-us/Img/bp_user_engagement_3.png)

### Community Engagement

Are users finding the support they need? Quantifying user engagement data from your internal Tableau community can help surface recurring questions and overall adoption issues. In this example, we'll dive into measuring the impact of a Data Doctor program within an internal community.

Popular metrics include the number of Data Doctor appointments over a period of time and the percentage of returning peers who ask questions, together giving a baseline to the quantity and focus of your users' issues. Other metrics can include growth of the Data Doctor or Tableau Champions team, or the number of Tableau Days attendees.

![Community Engagement Metrics](/tableau/current/en-us/blueprint/en-us/Img/bp_community_engagement_metrics.jpg)