---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f0e49d18b46c6baaa0c85d46a8f571f964d951a881d8f51056f1ed95fb2a1bf
title: Stats for Space Usage
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7dfbdbba0e298432edc3673e1b74894b6baa95c1bf2f263b874be9a582ba2c8
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Skip to main content](#main-content)

# Stats for Space Usage

The Stats for Space Usage view can help you identify which Tableau content uses the most disk space on the server. Disk space usage displays by user, by project and by the size of the Tableau content (workbook, data source, flow output or virtual connection) and is rounded down to the nearest number.

Note that virtual connections require Data Management. See [About Data Management](https://help.tableau.com/v0.0/server-linux/en-gb/dm_overview.htm) for details.

To open this view, click Site Status on the left nav, then under Dashboard, click Stats for Space Usage.

![A bar chart in the admin view shows the space utilisation on a site, categorised by user, project, workbook and data source.](/tableau/next/en-gb/server-linux/en-gb/Img/adminview_space.png)

Use the Min Size filter to control which Tableau content displays, based on the amount of space they use.

Three bar graphs give you information about space usage on your Tableau Server:

- Which Users Use the Most Space – This shows the users who own data sources and workbooks that use the most space. Click a username to filter the next two graphs for that user. Click the data source bar or the workbook bar for a user to filter the next two graphs for that type of object for that user. Click the selected user or bar to clear the selection.
- Which Projects Use the Most Space – This shows the projects with the data sources and workbooks that use the most space. If a user or object type is selected in the Which Users Use the Most Space graph, this displays information specific to the selection.
- Which Workbooks, Data Sources, Flows and Virtual Connections Use the Most Space – This shows which Tableau content uses the most space. The bars are colour-coded based on the length of time since the last refresh.

Move your cursor over any bar to display usage details:

![Users are organised by site, with their respective space utilisation depicted in a bar chart in the admin view.](/tableau/next/en-gb/server-linux/en-gb/Img/adminview_space_usage02.png)

Click on a bar to select it and update the other areas of the view based on that selection.