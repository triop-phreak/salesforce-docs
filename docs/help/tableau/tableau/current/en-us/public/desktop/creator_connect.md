---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9396366b351e7cc7e7c7092ba0f882750c3632c36cbce8eae31ee3bc3086a382
title: "Creators: Connect to Data on the Web"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e353b69ad31d5c52001baacbee51ff3e7e7f187e581911e7b7071b6685b92a6f
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[Skip to main content](#main-content)

# Creators: Connect to Data on the Web

Before you can create a workbook and build a view on the web to analyze your data on the web, you must connect to your data. Tableau supports connecting to data sources on the web published through Tableau Desktop, or, connecting to data directly through Tableau Cloud, Tableau Server, or Tableau Public.

Starting in 2019.3, Tableau Catalog is available as part of the Data Management offering for Tableau Server and Tableau Cloud. When Tableau Catalog is enabled in your environment, in addition to navigating and connecting to data from Explore, you can navigate and connect to more kinds of data, like databases and tables, from Tableau Catalog For more information about Tableau Catalog, see "About Tableau Catalog" in the [Tableau Server](https://help.tableau.com/current/server/en-us/dm_catalog_overview.htm) or [Tableau Cloud](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm) Help. Starting in 2021.4, Data Management includes virtual connections, a central access point to data. For more information, see "About Virtual Connections and Data Policies" in the [Tableau Server](https://help.tableau.com/current/server/en-us/dm_vconn_overview.htm) or [Tableau Cloud](https://help.tableau.com/current/online/en-us/dm_vconn_overview.htm) help.

## Open the Connect to Data page

On the web, you use the Connect to Data page to access data to connect to. After you sign in to Tableau Server or Tableau Cloud, you can open this page two ways:

- Home \> New > Workbook
- Explore > New > Workbook

If you’re on Tableau Public, you can open this page from your author profile:

- My Profile \> Create a Viz

The Connect to Data dialog displays a scrollable list of mixed content that’s popular. If you have a Data Management license, you can connect to data with a virtual connection, and if you have Data Management with Tableau Catalog enabled, you can also connect to external assets, like databases, files, and tables.

The responsive search field shows a list of suggestions that updates as you enter text. Filter search results by type of data, certification status, or other filters that depend on the type of data selected. For example, some types of data may allow you to filter based on tags, connection type, data quality warnings, or other criteria. Older versions of the dialog look and function slightly differently, but the overall function is similar.

![Connect to data on Tableau Cloud with options to connect to data sources, virtual connections, databases and files, or tables.](/tableau/current/en-us/public/desktop/en-us/Img/connect_to_data.png)

On the Connect to Data page, the tabs you see depend on the product you have.

On Tableau Server, select from the following tabs to connect to data: On this site, Files, and Connectors.

### Connect to data On this site

1. Select On this site to browse or search for published data sources.
2. Select the data source under Name and click the Connect button.

**Note:** In addition to connecting to data sources, when you have Data Management, you can use On this site to connect to data using a virtual connection. When Tableau Catalog is enabled you can also connect to databases, files, and tables.

### Connect to files

Tableau supports uploading Excel, text-based data sources (.xlsx, .csv, .tsv), and spatial file formats that only require one file (.kml, .geojson, .topojson, .json, and Esri shapefiles and Esri File Geodatabases packaged in a .zip) directly in your browser. In the Files tab of the Connect to Data pane, connect to a file by dragging and dropping it into the field or clicking Upload from Computer. The maximum file size you can upload is 1 GB.

### Use connectors

From the Connectors tab, you can connect to data housed in a cloud database or on a server in your enterprise. You must supply connection information for each data connection that you make. For example, for most data connections, you must supply a server name and your sign-in information.

[Supported Connectors](https://help.tableau.com/current/pro/desktop/en-us/exampleconnections_overview.htm) has information on how to connect Tableau to each of these connector types to set up your data source. If the connector you need doesn't appear in the Connectors tab, you can connect to data through Tableau Desktop and publish your data source to Tableau Cloud or Tableau Server for web authoring. Learn more about how to [Publish a Data Source](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources.htm) in Tableau Desktop.

When Tableau successfully connects to your data, the Data Source page opens so that you can prepare the data for analysis and begin building your view. To learn more, see [Creators: Prepare Data on the Web](https://help.tableau.com/current/pro/desktop/en-us/creator_data_prep.htm).

#### Tableau Server connectors

<table style="width: 100%;">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <td>
                                        <p>Actian Matrix*</p>
                                        <p>Alibaba AnalyticDB for MySQL‡</p>
                                        <p>Alibaba Data Lake Analytics‡</p>
                                        <p>Alibaba MaxCompute‡</p>
                                        <p>Amazon Athena‡</p>
                                        <p>Amazon Aurora for MySQL‡</p>
                                        <p>Amazon EMR&nbsp;Hadoop Hive‡</p>
                                        <p>Amazon Redshift‡</p>
                                        <p>Apache Drill‡</p>
                                        <p>Aster Database*</p>
                                        <p>Azure Data Lake Storage Gen2‡</p>
                                        <p>Box‡ </p>
                                        <p>Cloudera Hadoop‡</p>
                                        <p>Databricks‡</p>
                                        <p>Datorama by Salesforce‡</p>
                                        <p>Denodo‡</p>
                                        <p>Dremio by Dremio‡</p>
                                        <p>Dropbox‡</p>
                                        <p>Esri Connector‡</p>
                                        <p>Exasol‡</p>
                                    </td>
                                    <td>
                                        <p>Google BigQuery**‡</p>
                                        <p>Google BigQuery JDBC**‡</p>
                                        <p>Google Cloud SQL‡</p>
                                        <p>Google Drive‡</p>
                                        <p>Impala‡</p>
                                        <p>Kognito*</p>
                                        <p>Kyvos‡</p>
                                        <p>Hortonworks Hadoop Hive</p>
                                        <p>IBM BigInsights</p>
                                        <p>IBM DB2‡</p>
                                        <p>IBM PDA (Netezza)*</p>
                                        <p>Kyvos‡</p>
                                        <p>MariaDB‡</p>
                                        <p>MarkLogic*</p>
                                        <p>Microsoft Azure SQL Database‡</p>
                                        <p>Microsoft Azure Synapse Analytics‡</p>
                                        <p>Microsoft SQL Server‡</p>
                                        <p>MonetDB*</p>
                                        <p>MongoDB&nbsp;BI&nbsp;Connector‡</p>
                                        <p>MySQL‡</p>
                                    </td>
                                    <td>
                                        <p>OData‡</p>
                                        <p>OneDrive‡</p>
                                        <p>Oracle‡</p>
                                        <p>Pivotal Greenplum Database‡</p>
                                        <p>PostgreSQL‡</p>
                                        <p>Progress OpenEdge*</p>
                                        <p>Presto‡</p>
                                        <p>Qubole Presto‡</p>
                                        <p>SAP&nbsp;HANA (for virtual connections only)‡</p>
                                        <p>SAP Sybase ASE*</p>
                                        <p>SAP Sybase IQ*</p>
                                        <p>Salesforce‡</p>
                                        <p>SharePoint Lists‡</p>
                                        <p>SingleStore (formerly MemSQL)‡</p>
                                        <p>Snowflake‡</p>
                                        <p>Spark&nbsp;SQL‡</p>
                                        <p>Teradata***‡</p>
                                        <p>Vertica‡</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

\*Not available on Linux servers.

\*\*Google BigQuery needs OAuth when creating data sources from the web. Learn more about how server administrators can [Set up OAuth for Google.](https://help.tableau.com/current/server/en-us/config_oauth_google.htm)

\*\*\*Teradata web authoring currently doesn’t support query banding functionality. See [Teradata](https://help.tableau.com/current/pro/desktop/en-us/examples_teradata.htm) for details.

‡Supports virtual connections if you have Data Management. See [About Virtual Connections and Data Policies](https://help.tableau.com/current/server/en-us/dm_vconn_overview.htm) in the Tableau Server help for details.

#### Tableau Catalog Supported Connectors

Tableau Catalog supports making a connection with a subset of the data connectors that Tableau Server supports. If a data source, database, file, or table is grayed out, you can't connect from Tableau Server. You can, however, connect from the Tableau Desktop Connect pane, if you have the correct permissions.

On Tableau Cloud, select from the following tabs to connect to data: On this site, Files, Connectors, and Dashboard Starters.

### Connect to data On this site

1. Select On this site to browse to or search for published data sources.
2. Select the data source under Name and click the Connect button.

**Note:** In addition to connecting to data sources, when you have Data Management, you can use On this site to connect to data using a virtual connection. When Tableau Catalog is enabled you can also connect to databases, files, and tables.

### Connect to files

Tableau supports uploading Excel or text-based data sources (.xlsx, .csv, .tsv) directly in your browser. In the Files tab of the Connect to Data pane, connect to an Excel or text file by dragging and dropping it into the field or clicking Upload from Computer. The maximum file size you can upload is 1 GB.

### Use connectors

From the Connectors tab, you can connect to data housed in a cloud database or on a server in your enterprise. You must supply connection information for each data connection that you make. For example, for most data connections, you must supply a server name and your sign-in information.

[Supported Connectors](https://help.tableau.com/current/pro/desktop/en-us/exampleconnections_overview.htm) has information on how to connect Tableau to your data using connectors. If the connector you need doesn't appear in the Connectors tab, you can connect to data through Tableau Desktop and publish your data source to Tableau Cloud or Tableau Server for web authoring. Learn more about how to [Publish a Data Source](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources.htm) in Tableau Desktop.

**Note**: If you’re unable to connect to your data from Tableau Cloud, check to see if the database is publicly accessible. Tableau Cloud can only connect to data that's accessible from the public internet. If your data is behind a private network, you can connect using Tableau Bridge. To learn more, see [Publishers: Use Tableau Bridge to Keep Tableau Cloud Data Fresh](https://help.tableau.com/current/online/en-us/qs_refresh_local_data.htm).

#### Tableau Cloud Connectors

<table style="width: 100%;">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <td>
                                        <p>Alibaba AnalyticsDB for MySQL‡</p>
                                        <p>Alibaba Data Lake Analytics‡</p>
                                        <p>Amazon Athena‡</p>
                                        <p>Amazon Aurora for MySQL‡</p>
                                        <p>Amazon EMR&nbsp;Hadoop Hive‡</p>
                                        <p>Amazon Redshift‡</p>
                                        <p>Apache Drill‡</p>
                                        <p>Azure Data Lake Storage Gen2‡</p>
                                        <p>Azure Synapse Analytics (SQL Server compatible)</p>
                                        <p>Box‡</p>
                                        <p>Cloudera Hadoop‡</p>
                                        <p>Databricks‡</p>
                                        <p>Datorama by Salesforce‡</p>
                                        <p>Denodo‡</p>
                                        <p>Dremio by Dremio‡</p>
                                    </td>
                                    <td>
                                        <p>Dropbox*‡</p>
                                        <p>Esri Connector‡</p>
                                        <p>Exasol‡</p>
                                        <p>Google BigQuery*‡</p>
                                        <p>Google Cloud SQL (MySQL compatible)‡§</p>
                                        <p>Google Drive‡</p>
                                        <p>Hortonworks Hadoop Hive</p>
                                        <p>Impala‡</p>
                                        <p>Kyvos‡</p>
                                        <p>MariaDB‡</p>
                                        <p>Microsoft Azure SQL&nbsp;Database‡</p>
                                        <p>Microsoft Azure Synapse Analytics‡</p>
                                        <p>Microsoft SQL Server‡</p>
                                        <p>MongoDB BI&nbsp;Connector‡</p>
                                        <p>MySQL‡</p>
                                    </td>
                                    <td>
                                        <p>OData‡</p>
                                        <p>OneDrive*‡</p>
                                        <p>Oracle‡</p>
                                        <p>Pivotal Greenplum Database‡</p>
                                        <p>PostgreSQL‡</p>
                                        <p>Presto‡</p>
                                        <p>Qubole Presto‡</p>
                                        <p>Salesforce‡</p>
                                        <p>SAP&nbsp;HANA (for virtual connections only)‡</p>
                                        <p>SharePoint Lists‡</p>
                                        <p>SingleStore (formerly MemSQL)‡</p>
                                        <p>Snowflake‡</p>
                                        <p>Spark SQL‡</p>
                                        <p>Teradata**‡</p>
                                        <p>Vertica‡</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

\*For more information about using OAuth 2.0 standard for Google BigQuery, OneDrive, and Dropbox connections in Tableau Cloud, see [OAuth Connections](https://help.tableau.com/current/online/en-us/protected_auth.htm).

\*\*Teradata web authoring currently doesn’t support query banding functionality. See [Teradata](https://help.tableau.com/current/pro/desktop/en-us/examples_teradata.htm) for details.

‡Supports virtual connections if you have Data Management. See [About Virtual Connections and Data Policies](https://help.tableau.com/current/online/en-us/dm_vconn_overview.htm) in the Tableau Cloud help for details.

§Tableau Cloud doesn't support SSL using Google Cloud SQL.

#### Tableau Catalog Supported Connectors

Tableau Catalog supports making a connection with a subset of data connectors that Tableau Cloud supports. If a data source, database, file, or table is grayed out, you can't connect from Tableau Cloud. You can, however, connect from the Tableau Desktop Connect pane, if you have the correct permissions.

### Use Dashboard Starters

On Tableau Cloud, you can author and analyze data from LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM, and QuickBooks Online using Dashboard Starters. On the Dashboard Starter tab, from the list of pre-built designs, select an option and click Use Dashboard. See [Dashboard Starters for Cloud-based Data Sources](https://help.tableau.com/current/pro/desktop/en-us/starters.htm) for details.

### Web Authoring with Tableau Bridge

When authoring data views or working directly on the web within Tableau Cloud, Tableau Bridge provides full query support for a wide array of databases and cloud data environments:

- **Named connectors**: You can establish brand-new data connections directly during web authoring sessions for any supported named connectors exposed in the Tableau Cloud connection pane.
- **Non-named / generic connectors**: Web authoring is fully compatible with certain non-named database connectors when modifying content that already points to a functional, pre-existing Bridge-backed architecture. This includes:
    
    - The Edit Data Source option may not be available for all non-named connectors.
    - Editing an embedded data source inside an existing, functioning cloud workbook.

Tableau does not support editing published data sources via web authoring in all scenarios. The limitations are as follows:

- The **Edit Data Source** option may not be available for published data sources that use non-named (generic) connectors. The button appears greyed out.
- Editing a live published data source that contains multiple connections to Bridge data sources is not currently supported and will result in an error.

For more information, see [Connectivity with Bridge](https://help.tableau.com/current/online/en-us/to_sync_local_data.htm).

Select from the following tabs to connect to data: On Tableau Public, Files, and Connectors.

### Connect to data on Tableau Public

1. Select On Tableau Public to browse or search for published data sources.
2. On a data source, click the Connect button.

### Connect to files

Tableau supports uploading Excel or text-based data sources (.xlsx, .csv, .tsv) directly in your browser. In the Files tab of the Connect to Data pane, connect to an Excel or text file by dragging and dropping it into the field or clicking Upload from Computer. The maximum file size you can upload is 1 GB.

If you don’t have a data set, check out the free [sample data sets](https://public.tableau.com/en-us/s/resources?qt-overview_resources=1#qt-overview_resources) on the Tableau Public website.

### Use connectors

From the Connectors tab, you can connect to data housed in a cloud database. You must supply connection information for each data connection that you make. For example, for most data connections, you must supply your sign-in information.

[Supported Connectors](https://help.tableau.com/current/pro/desktop/en-us/exampleconnections_overview.htm) has information on how to connect Tableau to your data using connectors. If the connector you need doesn't appear in the Connectors tab, you can connect to data through Tableau Desktop and create an data extract.

**Note**: If you’re unable to connect to your data from Tableau Public, check to see if the database is publicly accessible. Tableau Public can only connect to data that's accessible from the public internet.

#### Tableau Public Connectors

<table style="width: 100%;">
                            <colgroup><col>
                            </colgroup><tbody>
                                <tr>
                                    <td>
                                        <p>Google Drive</p>
                                        <p>OData</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

## After you connect

When Tableau connects to your data, the Data Source page opens so that you can prepare the data for analysis and begin building your view. To learn more, see [Creators: Prepare Data on the Web](https://help.tableau.com/current/pro/desktop/en-us/creator_data_prep.htm).

## Keep data fresh in web authoring

**Update uploaded files in Tableau Cloud or Tableau Server**: If you manually upload a file (Excel or text) for web authoring, Tableau can’t refresh the file automatically. To update your data, select “Edit Connection” to upload a new version of the file.

In Tableau Public, go to your viz and click Request Update. You can also keep your data fresh automatically by selecting “Keep this data in sync” in Tableau Desktop Public Edition.

**Update file-based published data sources in Tableau Cloud**: If you have a published data source in Tableau Cloud (published through Tableau Desktop) that uses file-based data, you can keep it fresh using Tableau Bridge. For more information, see [Expand Data Freshness Options by Using Tableau Bridge](https://help.tableau.com/current/online/en-us/to_sync_local_data.htm).

Editing a published data source via web authoring is not supported in all scenarios. The limitations are as follows:

- The Edit Data Source option is not available for published data sources that use non-named (generic) connectors. The button may appear greyed out.
- Editing a live PDS— whether created via web authoring or published from Tableau Desktop—may result in a connection error. Tableau Cloud may attempt a direct connection to the database instead of routing through Bridge, causing the request to fail.
- Editing a live PDS that contains multiple connections to Bridge data sources is not currently supported and will result in an error.

Understanding errors during web authoring with Bridge

Error messages displayed during web authoring failures may not clearly indicate a Bridge-related issue. Common scenarios and what they mean:

- A network or login timeout error (e.g., "A network-related or instance-specific error has occurred" or "Login timeout expired") can indicate that Tableau Cloud fell back to a direct connection attempt instead of routing through Bridge. Verify that your Bridge client is connected and assigned to the correct pool.
- A NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL error indicates that no Bridge agents are assigned to the named pool configured for your site. Assign an active Bridge client to resolve this.
- If the Edit Data Source button is greyed out, the data source uses a non-named connector for which editing via web authoring is not currently supported.