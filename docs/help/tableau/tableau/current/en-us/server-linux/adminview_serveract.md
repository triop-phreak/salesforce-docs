---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e22ef3d7deff014237056f7c52c4b18f8a24fcf09a00382c1d039eff79b8272a
title: Traffic to Views
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14b4c16df1be0b71033c5eed338d4061c09ddbbfaf7107889a5021d48ee63ac1
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Skip to main content](#main-content)

# Traffic to Views

The Traffic to Views view gives you the ability to see how much of your user traffic goes to views.

You can filter what information is displayed and the time frame it comes from by selecting the view, the workbook, and the time range. Server administrators can specify the site.

![Two line charts display total view counts by day and time for two distinct users.](/tableau/current/en-us/server-linux/en-us/Img/adminview_user_traffic_views.png)

Two time lines at the top of the view show you how views are being used over a time range you specify (the default is the last 7 days):

- What is the Total View Count by Day—This shows total view count by day, based on the filters you set. Hover your mouse pointer over a point on the line to see the count of views. Select the point to update the other sections of the view based on your selection.
- What is the Total View Count by Time—This shows the view count by time of day. The filters and any selection impact this graph.

Two bar graphs at the bottom of the view show results that are filtered by the Min View Count filter at the top of the view. These show you the views that are most often accessed, and the users who most frequently access views Only those views and users with counts greater than or equal to the minimum view count value are displayed:

- What Views are Seen the Most—This is a list of the most visited views. Like the other sections of the view, the information is limited by filters and any selection you make.
- Who Accesses Views Most Often—This shows the users who most often access the views and is limited by filters and any selection you make.