---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bd618e02915ade5450dd1bd654ca12120bf1704e554bea3d1aa741f389baaee
title: Actions by Specific User
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/adminview_user.md
canonical_url: https://help.tableau.com/current/server/en-gb/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c21f65b4c929ba54ce27de4d75d22fa038db1085fb775e0218b6a2be6d1cc035
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[Skip to main content](#main-content)

# Actions by Specific User

The Actions by Specific User view gives you insight into how individual users are working in your Tableau Server installation. You can filter the view by user name, actions, and time range. Server administrators on multi-site installations can filter by site.

![Viz displays a user's server actions over the past week, with distinct lines for each type of action, including access and interactions, publish and downloads, and subscriptions.](/tableau/current/en-gb/server/en-gb/Img/adminview_user_specific.png)

Up to three separate groups of time lines show you how a selected user is using Tableau Server over a time range you specify (the default is the last 7 days). If no actions are selected for a particular group, or if no actions were taken, that group does not display. Possible groups are:

- Access & Interactions – This shows you sign in (log on) activity, view access and data source use. This means any interaction with a Data Source by the selected user, including extract refreshes scheduled by that user, or the user accessing a workbook that is associated with that data source.
- Publish & Download – This shows publishing and downloading of flows, workbooks and data sources.
- Subscriptions – This shows counts of subscription email sent for workbooks and views. It also shows the counts of flow runs.

A bar graph at the bottom of the view shows which items the selected user is using.

Use the legend at the bottom to view a subset of the displayed actions. Click a single action to highlight the line for the action, or **Ctrl + Click** on multiple actions to highlight more than one. To clear the selection and display all the selected actions, click on any action in the legend.