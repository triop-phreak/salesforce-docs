---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24b23cf427e280482285deb0be06d63b815564ab13d849516c3a548a48bc4998
title: Refresh Data on a Schedule
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f1064ce85a4e6a7231cc9a1fb3ad2a3c0da4bd76b3caf5c65bfa52792ebc304
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Skip to main content](#main-content)

# Refresh Data on a Schedule

You can schedule refresh tasks for published extract data sources and published workbooks that connect to extracts. New schedules can be created by Tableau Server Administrators on the Schedules page. For more information, see [Create or Modify a Schedule](https://help.tableau.com/current/server-linux/en-gb/schedule_manage_create.htm).

For information on how to refresh flow outputs, see [](https://help.tableau.com/current/server/en-gb/prep_conductor_schedule_flow_task.htm)[Schedule Flow Tasks](https://help.tableau.com/current/server-linux/en-gb/prep_conductor_schedule_flow_task.htm).

To avoid unnecessary scheduled refreshes, consider giving users the permission capability to refresh an extract on demand. For more information, see [Refresh Extracts](https://help.tableau.com/current/server/en-gb/permissions_capabilities.htm) for workbooks or data sources.

1. When you’re signed in to Tableau Server, select Explore from the left navigation pane, and then, depending on the type of content you want to refresh, select All Workbooks or All Data Sources from the drop-down menu.
2. Select the check box for the workbook or data source you want to refresh, and then select Actions > Refresh Extracts.
3. In the Create Extract dialog box, select the Recommended tab and complete the following steps:
    
    1. Select the schedule you want.
    2. If available, specify whether you want a full or incremental refresh.
        
        A full refresh is performed by default. Incremental refresh is available only if you configured for it in Tableau Desktop or web authoring in Tableau Server before publishing the extract. For more information, see [Refreshing Extracts](https://help.tableau.com/current/pro/desktop/en-gb/extracting_refresh.htm) in the Tableau Help.
    3. Click the Schedule Refresh button.
        
        ![A dialog box for scheduling extract refreshes.](/tableau/current/en-gb/server-linux/en-gb/Img/schedule_add1.png)