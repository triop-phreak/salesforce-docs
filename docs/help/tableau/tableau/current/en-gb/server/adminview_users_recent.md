---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c16ef018b04b326ea2e8e8f1a8fde0f995c475bb9722b33949f8915612610880
title: Actions by Recent Users
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server/en-gb/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbd0611fa786496e6ad1a7652ed5d464da9ce0afa2fa5cb6943202818a8c1ee1
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Skip to main content](#main-content)

# Actions by Recent Users

The Actions by Recent Users view shows you which signed-in users have been active on Tableau Server over the past 24 hours. This can be useful if you need to perform some maintenance activity and want to know how many and which users this will affect, and what they are doing on Tableau Server.

The view Active, Recently Active, and Idle users that are currently signed in to Tableau Server. For this view, an active user is one who took an action in the last 5 minutes, a recently active user is one who last took an action within 30 minutes, and an idle user is one who last took an action more than 30 minutes ago. The actions are displayed in the lower section of the view.

![A table with two sections. The first section contains a list of users, their associated site names and the time of their last activity. The second section displays a scatter plot of user actions over time.](/tableau/current/en-gb/server/en-gb/Img/adminview_recentuser.png)

Select a user to see only the actions that user performed recently. Hover over an action to see details of the action.

![Tooltip shows the type of action that a user last performed and when the action happened.](/tableau/current/en-gb/server/en-gb/Img/adminview_user_recent01.png)