---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6176d7eb230047661cc7198a6cd1a60a18f1b5a3b44a9b2c6c4ac4c53f07ba4d
title: Configure Workbook Performance after a Scheduled Refresh
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/perf_workbook_scheduled_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/perf_workbook_scheduled_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f6ee0f91e3a5c57dead69b35954e8efd42e7a43724821d3b974979eab89dc1f
description: Configure workbook caching to improve load times after a scheduled extract refresh.
---
[Skip to main content](#main-content)

# Configure Workbook Performance after a Scheduled Refresh

To improve the load times for workbooks, Tableau Server caches the results of queries included in workbooks. For most workbooks, query results are computed and cached when they are first viewed by a user on Tableau Server. However, for workbooks that connect to data extracts, Tableau Server can recompute query results when the corresponding extract refresh tasks run. This reduces the load time for these workbooks when they are first viewed, so this option is turned on by default for workbooks that have been viewed recently.

> [!IMPORTANT]
> 
> **Important!** External query cache warmup will be deprecated in version 2023.1. To improve view load times for Tableau Server workbooks, you should allow View Acceleration on your site instead. For more information, see [View Acceleration](https://help.tableau.com/current/server/en-gb/data_acceleration.htm).

## Determine the performance impact

Although this option reduces the initial load time for workbooks, recomputing query results also increases the load on Tableau Server. If your Tableau Server installation is already performance-constrained, you might want to turn this option off or lower the threshold for workbook caching.

Here are some possible reasons why you might want to turn this option off or lower the threshold:

- The [Background Tasks for Non Extracts](https://help.tableau.com/current/server-linux/en-gb/adminview_backgrnd_nonextract.htm) administrative view displays many long-running jobs in the Warming up external query cache on data change category.
- The [Background Task Delay](https://help.tableau.com/current/server-linux/en-gb/adminview_background_task_delay.htm) administrative view displays long delays.
- CPU and memory consumption for the backgrounder processes is consistently high.

However, note that this is only one of the options that impacts the performance of background tasks. For more information about performance, see [Performance](https://help.tableau.com/current/server-linux/en-gb/perf_toc.htm).

## Turn off workbook caching for the server

To decrease the load on Tableau Server, you can turn off workbook caching after a scheduled refresh at the server-level. If you turn this option off, Tableau Server caches query results for workbooks the first time the workbooks are viewed.

Use the following tsm configuration set option to turn off workbook caching after a scheduled refresh:

backgrounder.externalquerycachewarmup.enabled

For more information on how to use and apply tsm set options, see [tsm configuration set Options](https://help.tableau.com/current/server-linux/en-gb/cli_configuration-set_tsm.htm).

## Turn off workbook caching for a site

You can also turn off workbook caching after a scheduled refresh for an individual site. For example, you might do this if there is one site in particular that contains many slow workbooks which increase load on the server.

1. Select the site for which you want to turn off workbook caching in the sites drop-down.
2. Click Settings.
3. In the Workbook Performance after a Scheduled Refresh section, clear the check box.

**Note**: Although this option is available in the settings for an individual site, you must have server administrator permissions to view it.

## Configure the workbook caching threshold

Tableau Server only recomputes query results for workbooks that both have scheduled refresh tasks and have been viewed recently.

You can increase or decrease the number of workbooks that are cached after a scheduled refresh with the following tsm configuration set option:

backgrounder.externalquerycachewarmup.view\_threshold

By default, the threshold is set to 2.0. The threshold is equal to the number of views that a workbook has received in the past seven days divided by the number of refreshes scheduled in the next seven days. (If a workbook has not been viewed in the past seven days, it is unlikely that it will be viewed soon, so Tableau Server does not spend resources recomputing queries for the workbook.)