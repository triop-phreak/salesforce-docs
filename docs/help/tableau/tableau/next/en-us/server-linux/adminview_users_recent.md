---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6762dc2d84f7ba533b1788670e94d7656b695e9cdb6c47451374f5c3453e7cf9
title: Actions by Recent Users
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8bf78fe2bcb61e879a6e1e915763df06d678859dfe51ea006c9f430b7a249e4
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Skip to main content](#main-content)

# Actions by Recent Users

The Actions by Recent Users view shows you which signed-in users have been active on Tableau Server over the past 24 hours. This can be useful if you need to perform some maintenance activity and want to know how many and which users this will affect, and what they are doing on Tableau Server.

The view Active, Recently Active, and Idle users that are currently signed in to Tableau Server. For this view, an active user is one who took an action in the last 5 minutes, a recently active user is one who last took an action within 30 minutes, and an idle user is one who last took an action more than 30 minutes ago. The actions are displayed in the lower section of the view.

![A table with two sections. The first section contains a list of users, their associated site names, and the time of their last activity. The second section displays a scatter plot of user actions over time.](/tableau/next/en-us/server-linux/en-us/Img/adminview_recentuser.png)

Select a user to see only the actions that user performed recently. Hover over an action to see details of the action.

![Tooltip shows the type of action that a user last performed and when the action happened.](/tableau/next/en-us/server-linux/en-us/Img/adminview_user_recent01.png)