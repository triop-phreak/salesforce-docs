---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41582df422de2a9e9e748d312a4b2aa7b20b6d32a08fb0cc398b9bb0a352dd0c
title: Stats for Load Times
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server/en-us/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5de3f9e309cb1cd5bd2235d93637024d589ee95306227a1b3719788d95f03743
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Skip to main content](#main-content)

# Stats for Load Times

The Stats for Load Times view shows you which views are the most expensive in terms of server performance. You can filter by view and time range. Server administrators can filter by site. You can also limit the view based on load time in seconds, using the sliding Load Time filter. Load times are for the server. Depending on your client browser and networking, actual load time may vary slightly.

The Average Load Times graph shows average load times for views based on the filters you set. Hover over a point to see details. Select a point on the line to update the rest of the view for the selection:

![The line chart displays load times for views over the past hour, while the scatter plot visualizes load times for individual views.](/tableau/current/en-us/server/en-us/Img/adminview_loadtime.png)

The Exact Load Times view shows exact time to load the listed views. A vertical line shows the average load time for each view. Select a mark to see details of a specific instance of the view loading:

![A table with a list of views and their load times.](/tableau/current/en-us/server/en-us/Img/adminview_load_time_exact.png)