---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76b835f48cbae1429d9daa0252b14287d4d7ff1bd69c3a739610b6d3081b57d2
title: Actions by Recent Users
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afce7eec5388e7cb5249ab626d3f69529d9328cb193d3a85434e2a5947c1db9b
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Skip to main content](#main-content)

# Actions by Recent Users

The Actions by Recent Users view shows you which signed-in users have been active on Tableau Server over the past 24 hours. This can be useful if you need to perform some maintenance activity and want to know how many and which users this will affect, and what they are doing on Tableau Server.

The view Active, Recently Active, and Idle users that are currently signed in to Tableau Server. For this view, an active user is one who took an action in the last 5 minutes, a recently active user is one who last took an action within 30 minutes, and an idle user is one who last took an action more than 30 minutes ago. The actions are displayed in the lower section of the view.

![A table with two sections. The first section contains a list of users, their associated site names, and the time of their last activity. The second section displays a scatter plot of user actions over time.](/tableau/next/en-us/server/en-us/Img/adminview_recentuser.png)

Select a user to see only the actions that user performed recently. Hover over an action to see details of the action.

![Tooltip shows the type of action that a user last performed and when the action happened.](/tableau/next/en-us/server/en-us/Img/adminview_user_recent01.png)