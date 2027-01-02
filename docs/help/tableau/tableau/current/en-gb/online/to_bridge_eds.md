---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f244b927274bccf107d19cc6f8a08f273db37f6157ed5a258cb07bb6ca44b6b9
title: Using Embedded Data Sources
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/to_bridge_eds.md
canonical_url: https://help.tableau.com/current/online/en-gb/to_bridge_eds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dee7d05870cbf180ec3ce9ef4d8fbcd1e76c4ddee0da909a11e6276568826035
description: Use embedded data sources with Tableau Bridge.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Use Embedded Data Sources

Tableau Bridge supports embedded data sources (EDS) and published data sources. With EDS support, existing content requiring Bridge can be migrated as is rather than converting embedded data sources to published data sources.

**Note**: For Bridge extract refresh connections that contain embedded data sources, you can combine data from multiple sources. See [Multiple connection scenarios](https://help.tableau.com/current/online/en-gb/to_bridge_manage.htm).

## Considerations

- Bridge can support up to 16 live queries per client. With embedded data sources support, there’s an additional count against the refreshed quota.
- See [Bridge Site Capacity](https://help.tableau.com/current/online/en-gb/to_bridge_site_capacity.htm) for information about how Tableau Bridge can impact site capacity.
- When data is embedded in the workbook, it's exclusive to the workbook; it's not available for other Tableau Desktop users to connect to. You can set up extract refresh schedules as you do for data sources that are published.
- Each embedded data source has a separate connection to the data. Performance can be affected when connecting to duplicate copies of data, for example when connecting to the same original data and each workbook has its own refresh schedule.
- Existing scheduled jobs will be routed to Bridge once the pool mappings and private network allowlist for the data source are configured. This is because the network type for embedded data sources is determined by the pool mappings and private network allowlist.
- A published data source is typically the best option for long-running extract refresh tasks. For more information, see [Optimise Bridge Refresh Performance](https://help.tableau.com/current/online/en-gb/to_bridge_eds_performance.htm).
- Embedded extracts refreshed using Tableau Bridge use live queries. The extract is written on the Tableau Cloud server rather than on the Tableau Bridge client computer. Therefore, consider the live query timeout as you plan your organisation's embedded extract usage. See [Timeout limits](https://help.tableau.com/current/online/en-gb/to_bridge_scale.htm#timeout).

### Limitations

- Bridge legacy schedules aren’t supported.
- The default pool does not support embedded data sources. You must use a pool that has been configured. For more information, see [Configure the Bridge Client Pool](https://help.tableau.com/current/online/en-gb/to_enable_bridge_live_connections.htm).
- Live connections for file data (such as .cvs and .xlsx) aren’t supported by Bridge when the connection is an embedded data source.
- Extract refreshes for embedded data source files are supported on the Bridge Windows client. You must use a configured pool for embedded data sources and the file path must use the UNC format. Tableau recommends that you limit the size of files to 5 GB.
- File data isn’t supported on Bridge for Linux for Containers.
- Workbooks published with the Tableau REST API, or tools that use the API (such as the Content Migration Tool), do not support data refreshes through Tableau Bridge if the data sources are embedded.
    - This limitation also applies to workbooks uploaded manually using the ‘Upload’ option directly within the Tableau Cloud web interface.
    - For Excel or flat files pointing to a UNC path, publishing with the REST API will result in a [`FAKEPATH` error](https://help.salesforce.com/s/articleView?id=005232592&type=1). This occurs because the API-based publishing process cannot properly resolve the local or network file path for the Bridge client.
    - Workaround: To ensure that embedded Excel data sources can refresh successfully with Tableau Bridge, you must publish the workbook directly from Tableau Desktop. Alternatively, we recommend publishing the data source separately to Tableau Cloud and then connecting the workbook to that published data source.

### Embedded Data Source with a Live connection

1. Set up pool mappings for the data source. For more information, see [Configure the Bridge Client Pool](https://help.tableau.com/current/online/en-gb/to_enable_bridge_live_connections.htm).
2. From Tableau Desktop, set the data source connection to Live.
3. From the worksheet, click Server \> Publish Workbook.

![](/tableau/current/en-gb/online/en-gb/Img/bridge_eds_wb.png)

5. To see the data sources embedded in the workbook, click Data Sources.

![](/tableau/current/en-gb/online/en-gb/Img/bridge_eds_ds.png)

7. Click Publish.

After the workbook is published, the workbook is rendered with the data sources included in the workbook.

### Embedded Data Source with an Extract connection

1. Set up pool mappings for the data source. For more information, see [Configure the Bridge Client Pool](https://help.tableau.com/current/online/en-gb/to_enable_bridge_live_connections.htm).
2. From Tableau Desktop, set the data source connection to Extract.
3. Click the worksheet and in the Save Extract As form, provide a name for the extract data source.
4. From the worksheet, click Server \> Publish Workbook.

![](/tableau/current/en-gb/online/en-gb/Img/bridge_EDS_extract2.png)

6. (Optional) In the Manage Data Sources menu, choose to allow refresh access.

![](/tableau/current/en-gb/online/en-gb/Img/bridge_EDS_extract_access.png)

8. Click Publish.

After the workbook is published, the workbook is rendered with the data sources included in the workbook.

### Editing the data source

Optionally, after you publish the workbook, you can change the connection type from Live to Extract from the Data Sources tab or from the workbook. You can also change the connection type from Extract to Live from the workbook.

To change the connection type from Live to Extract from the Data Sources tab:

1. Go to the Data Sources tab.
2. From the Actions menu, select Extract.

![](/tableau/current/en-gb/online/en-gb/Img/bridge_eds_extract.png)

To change the connection type from Live to Extract from the workbook:

1. Go to the View tab.
2. Click Edit Workbook.

![](/tableau/current/en-gb/online/en-gb/Img/bridge_eds_edit_workbook.png)

4. Click the Data Source tab in the lower left corner, and then click Extract in the upper right corner.
5. Click Create Extract.

When a workbook data source is changed to Extract, a job is automatically created.

To change the connection type from Extract to Live, change the connection from the workbook. Do not change the data source from Extract to Live from the Data Sources tab.

1. Go to the View tab.
2. Click Edit Workbook.

![](/tableau/current/en-gb/online/en-gb/Img/bridge_eds_edit_workbook.png)

4. Click the Data Source tab in the lower left corner, and then click Live in the upper right corner.
5. Click Publish and refresh the workbook page.

### Viewing refresh jobs

There are several Task Types available to view from the Jobs page.

For embedded data sources that use Bridge, the task type is Extract Refresh/Creation. For published data sources that use the Bridge client, the task type is Bridge Refresh.

![](/tableau/current/en-gb/online/en-gb/Img/bridge_eds_jobs2.png)

> [!IMPORTANT]
> 
> **Note**: When changing the published workbook connection type from Live to Extract, a scheduled job is created. However, the Task type doesn’t indicate that the Bridge client was used for the data source for the scheduled job refresh or when running Refresh Now. The task type is listed as Extract Refresh/Creation.

### Refreshing an Extract

You can refresh extracts of data hosted with most cloud data providers directly on Tableau Cloud.

1. Sign in to the Tableau Cloud site to which the data source is published.
2. On the Data Sources page, select the More actions icon (…) next to the data source you want to refresh, and then select Refresh Extracts or Refresh Extracts from the menu.

![](/tableau/current/en-gb/online/en-gb/Img/bridge_edsextract_refresh.png)

4. Selecting Refresh Extracts schedules the refresh but doesn’t run the refresh immediately. To run the refresh, go to the Extract Refreshes tab, select the More actions icon (…) next to the data source, then click Run Now.

## Other articles in this section