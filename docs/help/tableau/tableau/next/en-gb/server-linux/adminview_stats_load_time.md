---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12194b37d0ff67161182faaf113c0d68b3736f7dafcd556548b5faaf835a1e6d
title: Stats for Load Times
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 962f8586ada646b92e36391da3104ac36306087bb42ea2269d4f71a85bc1bfb3
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Skip to main content](#main-content)

# Stats for Load Times

The Stats for Load Times view shows you which views are the most expensive in terms of server performance. You can filter by view and time range. Server administrators can filter by site. You can also limit the view based on load time in seconds, using the sliding Load Time filter. Load times are for the server. Depending on your client browser and networking, actual load time may vary slightly.

The Average Load Times graph shows average load times for views based on the filters you set. Hover over a point to see details. Select a point on the line to update the rest of the view for the selection:

![The line chart displays load times for views over the past hour, while the scatter plot visualises load times for individual views.](/tableau/next/en-gb/server-linux/en-gb/Img/adminview_loadtime.png)

The Exact Load Times view shows exact time to load the listed views. A vertical line shows the average load time for each view. Select a mark to see details of a specific instance of the view loading:

![A table with a list of views and their load times.](/tableau/next/en-gb/server-linux/en-gb/Img/adminview_load_time_exact.png)