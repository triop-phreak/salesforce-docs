---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 054452adc8a09a42d59dfc7ea70e6a558bdebb1fe86a7a14e8ea8233090128a2
title: Schedule Extract Refreshes for a Virtual Connection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/online/en-us/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 811a89d150316de0e66a70c45e7c8c4395e14d8045907e45fa18c4120ce5a967
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Schedule Extract Refreshes for a Virtual Connection

One of the benefits of virtual connections is that you can reuse the same extract multiple times, reducing data proliferation and removing redundant extract refresh jobs. To ensure that extract data is fresh for any content that uses a virtual connection, you can create an extract refresh schedule for the tables in your connection after you publish the connection.

You can also schedule extract refreshes of data sources and workbooks that use virtual connections. See [Schedule Refreshes on Tableau Cloud](https://help.tableau.com/current/online/en-us/schedule_add.htm) and [Refresh Data on a Schedule](https://help.tableau.com/current/server/en-us/schedule_add.htm) (Tableau Server).

## Create extracts for tables

First, confirm that at least one table is set to extract mode, then create an extract. See [Select live or extract mode for tables](https://help.tableau.com/current/online/en-us/dm_vconn_create_conn.htm#virtual-connection-extract).

## Schedule extract refreshes on Tableau Cloud

1. Navigate to the virtual connection page. (From the Home or Explore page, click Virtual Connections from the dropdown menu, then select your virtual connection.)
2. At the top of the page, a heading should say Data is Extract. If it says Data is Live, refresh your browser.
3. Select the Scheduled Tasks tab and click +New Task.
4. The Create Scheduled Task dialog box opens. The Create Scheduled Task dialog box looks different in Tableau Server and Tableau Cloud. If you are using Tableau Server, see [Schedule Extract Refreshes for a Virtual Connection](https://help.tableau.com/current/server/en-us/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-server) in the Tableau Server Product Help.
5. Select the Refresh Frequency using the dropdowns for Repeats, Every, and At. Use the buttons under On to select the days of the week.
6. For cases when multiple tables use extracts, select Dependent or Independent.
    - Dependent means that none of the extracts will be updated if one or more tables' extract refresh jobs fails.
    - Independent means that the success or failure of a table's extract job doesn't affect whether or not other tables' extracts are updated.
7. Select Refresh Type. You can configure the type of extract in the virtual connection editor. For more information, see the Incremental Extracts section of the [Create a Virtual Connection page](https://help.tableau.com/current/online/en-us/dm_vconn_create_conn.htm#incremental-extract).
    - Full means that full extract refresh jobs will be run on all extracts in the virtual connection, regardless of whether they are configured for full extract refresh or incremental extract refresh.
    - Incremental means that incremental extract refresh jobs will be run on all incremental extracts in the virtual connection. For all other extracts in the virtual connection, full extract refresh jobs will be run.
8. Select Add or Edit Tables and select the tables you want to refresh.
9. Select OK.
10. Select Apply.
![](/tableau/current/en-us/online/en-us/Img/dm_vconn_online_extract_sched.png)

Virtual connections that connect to private network data use Tableau Bridge to keep data fresh. For more information, see [Configure and Manage the Bridge Client Pool](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm).

## Time limit for virtual connection extract refreshes

To ensure that long running refresh tasks don't take up all system resources and don't prevent refreshes of other extracts on your site, extract refreshes for a virtual connection are subject to a two-hour time limit.

For more information about the timeout limit for refresh tasks and suggestions for resolving these errors, see [Time limit for extract refreshes](https://help.tableau.com/current/online/en-us/schedule_add.htm#timeout).

Incremental refreshes can reduce the time needed to refresh an extract. Starting with Tableau Cloud June 2024 and Tableau Server 2024.2, virtual connections support incremental refresh for table extracts. Prior to that release, virtual connections only supported full refreshes.

**Note:** Within a single extract refresh job, Tableau extracts multiple tables in parallel. However, a virtual connection with extracts uses a single extract file for all the extracted tables. Because of this, extract refresh jobs can take longer than expected even when a table being refreshed is relatively small.

## Who can do this

To publish a virtual connection or set permissions, you must

- have credentials to the database that the virtual connection connects to, and
- be a server or site administrator, or a Creator.

## Next step

After you schedule extract refreshes for a virtual connection, you can [Use a Virtual Connection](https://help.tableau.com/current/online/en-us/dm_vconn_use.htm)