---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 467b2fb6797474c07fdf6d5b8aa279f551c1917fbdbfd50534c37e4bcb162991
title: Actions by All Users
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 709031d0fb5325aabbf60d3ec7c775d949ded2949ed6a467a8c5126bede406f5
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[Skip to main content](#main-content)

# Actions by All Users

The Actions by All Users view gives you insight into how your Tableau Server installation is being used. You can filter the view by actions and by time range. Server administrators can filter by site. The Total Users count shows the number of users who have performed an action. This value is not affected by any filtering. The Active user count shows the number of active users who have performed one of the selected actions.

![A line chart displays the actions taken by users on a server over a seven-day duration.](/tableau/current/en-us/server-linux/en-us/Img/adminview_user_access.png)

Up to three separate groups of time lines show you how users are using Tableau Server over a time range you specify (the default is the last 7 days). If no actions are selected for a particular group, that group does not display. Possible groups are:

- Access & Interactions—This shows you sign in (log on) activity, view access and data source use.
- Publish & Download—This shows publishing and downloading of flows, workbooks and data sources.
- Subscriptions—This shows counts of subscription email sent for workbooks and views. It also shows the counts of flow runs.

Use the legend at the bottom to view a subset of the displayed actions. Click a single action to highlight the line for the action, or **Ctrl + Click** on multiple actions to highlight more than one. To clear the selection and display all the selected actions, click on any action in the legend.