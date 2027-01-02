---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14cffd50c84bfd30f59cf8bae611cdd100bfc952768fe1ef33a4fa691f845fba
title: Stats for Space Usage
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e19e2a6a01e19d45b53e10588b6bf53211cf7db61663216c5e3c77c04ae5ce15
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Skip to main content](#main-content)

# Stats for Space Usage

The Stats for Space Usage view can help you identify which Tableau content uses the most disk space on the server. Disk space usage displays by user, by project, and by the size of the Tableau content (workbook, data source, flow output, or virtual connection) and is rounded down to the nearest number.

Note that virtual connections require Data Management. See [About Data Management](https://help.tableau.com/current/server-linux/en-us/dm_overview.htm) for details.

To open this view, click Site Status on the left nav, and then under Dashboard, click Stats for Space Usage.

![A bar chart in the admin view shows the space utilization on a site, categorized by user, project, workbook, and data source.](/tableau/current/en-us/server-linux/en-us/Img/adminview_space.png)

Use the Min Size filter to control which Tableau content displays, based on the amount of space they use.

Three bar graphs give you information about space usage on your Tableau Server:

- Which Users Use the Most Space—This shows the users who own data sources and workbooks that use the most space. Click a user name to filter the next two graphs for that user. Click the data source bar or the workbook bar for a user to filter the next two graphs for that type of object for that user. Click the selected user or bar to clear the selection.
- Which Projects Use the Most Space—This shows the projects with the data sources and workbooks that use the most space. If a user or object type is selected in the Which Users Use the Most Space graph, this displays information specific to the selection.
- Which Workbooks, Data Sources, Flows, and Virtual Connections Use the Most Space—This shows which Tableau content uses the most space. The bars are color-coded based on the length of time since the last refresh.

Move your cursor over any bar to display usage details:

![Users are organized by site, with their respective space utilization depicted in a bar chart in the admin view.](/tableau/current/en-us/server-linux/en-us/Img/adminview_space_usage02.png)

Click on a bar to select it and update the other areas of the view based on that selection.