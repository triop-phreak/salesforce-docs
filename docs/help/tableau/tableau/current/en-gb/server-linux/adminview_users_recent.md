---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9520611c7f61d63a7f733ceddf6f7a75db074287f6fe6ce90c1ccf937401d96f
title: Actions by Recent Users
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d2918d2ffe0493f9d8b33c7afa973918a7553216b6c04fb9e51987ec9e91ee5
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Skip to main content](#main-content)

# Actions by Recent Users

The Actions by Recent Users view shows you which signed-in users have been active on Tableau Server over the past 24 hours. This can be useful if you need to perform some maintenance activity and want to know how many and which users this will affect, and what they are doing on Tableau Server.

The view Active, Recently Active, and Idle users that are currently signed in to Tableau Server. For this view, an active user is one who took an action in the last 5 minutes, a recently active user is one who last took an action within 30 minutes, and an idle user is one who last took an action more than 30 minutes ago. The actions are displayed in the lower section of the view.

![A table with two sections. The first section contains a list of users, their associated site names and the time of their last activity. The second section displays a scatter plot of user actions over time.](/tableau/current/en-gb/server-linux/en-gb/Img/adminview_recentuser.png)

Select a user to see only the actions that user performed recently. Hover over an action to see details of the action.

![Tooltip shows the type of action that a user last performed and when the action happened.](/tableau/current/en-gb/server-linux/en-gb/Img/adminview_user_recent01.png)