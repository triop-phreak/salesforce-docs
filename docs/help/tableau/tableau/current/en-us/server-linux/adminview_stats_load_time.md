---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7531f2d50c3b30f1af17037ff38f50510bc19ecfe26d5632877a8f765983a7b0
title: Stats for Load Times
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3d5a9ffa69f1f6199eca85f4e617f94ca126aa62ce69f470e7106dc1cb19c12
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Skip to main content](#main-content)

# Stats for Load Times

The Stats for Load Times view shows you which views are the most expensive in terms of server performance. You can filter by view and time range. Server administrators can filter by site. You can also limit the view based on load time in seconds, using the sliding Load Time filter. Load times are for the server. Depending on your client browser and networking, actual load time may vary slightly.

The Average Load Times graph shows average load times for views based on the filters you set. Hover over a point to see details. Select a point on the line to update the rest of the view for the selection:

![The line chart displays load times for views over the past hour, while the scatter plot visualizes load times for individual views.](/tableau/current/en-us/server-linux/en-us/Img/adminview_loadtime.png)

The Exact Load Times view shows exact time to load the listed views. A vertical line shows the average load time for each view. Select a mark to see details of a specific instance of the view loading:

![A table with a list of views and their load times.](/tableau/current/en-us/server-linux/en-us/Img/adminview_load_time_exact.png)