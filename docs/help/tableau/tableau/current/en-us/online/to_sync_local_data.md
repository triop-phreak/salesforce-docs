---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a179a64f9d772f059465e45586a8d86d48cfc993b610be5a547685796311afbb
title: Connectivity with Bridge
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/en-us/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6e3a6b0cc4dcbed31881dd864ffc3d34a54176fb35c7733c264d616ce402e12
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Connectivity with Bridge

When data sources or virtual connections connect to private network data that Tableau Cloud can't reach directly, Tableau Bridge is used to facilitate connectivity.

## Connection types

Tableau Bridge supports on-premise data or data in a virtual cloud that is behind the firewall. The data can range from CSV files on your private network or data stored in a data warehouse.

For cloud data that Tableau Cloud can reach directly, setting up refresh schedules directly with Tableau Cloud is almost always a better choice. For example, you might be able to connect to a MySQL database hosted on a cloud platform. In a scenario like this, you can set up a refresh schedule for extracts that connect to this type of data directly with Tableau Cloud.

**Extract refreshes**

When data sources or virtual connections use extracts to connect to private network data, Bridge can be used to perform scheduled refreshes of those extracts. Refreshes can be scheduled, in most cases, by the content owner as part of the publishing process. For extract refresh requirements, see [Additional requirements for extract connections](https://help.tableau.com/current/online/en-us/to_bridge_client.htm#conn_extract).

**Live connections**

Bridge supports data sources or virtual connections with live connections to private network data using a feature called live queries. If the content owner publishes a data source or virtual connection that uses a live connection to data that Tableau Cloud detects that it can't reach directly, live queries are automatically used. For live query requirements, see [Additional requirements for live connections](https://help.tableau.com/current/online/en-us/to_bridge_client.htm#conn_live).

- Bridge doesn't support live connections for some cloud data sources. These include Google Cloud SQL, OData, and Progress OpenEdge. Use extract connections to keep data fresh.
- Bridge doesn't support live connections for some private cloud-based data sources. These include Google Drive, Box, OneDrive, Dropbox, and Azure Data Lake Storage Gen2. Use extract connections to keep data fresh.
- Live connections to file-based data such as CSV, text, Excel, statistical (.sas7bdat) isn’t supported.

**Virtual connections**

Bridge supports virtual connections, which provide a sharable central access point to data.

- Snowflake isn’t supported when used with virtual connections.
- OAuth for virtual connections is not supported when used with Tableau Bridge.

**File data**

The latest version of Windows client and Bridge for Linux for Containers support extracting file data including CSV, Excel, text, statistical (.sas7bdat), PDF, and spatial files.

- Extract refreshes for published data source files are supported. We recommend using the UNC format for file data connectivity. If you are connecting to a local file path, you must use the Default pool.
- Extract refreshes for embedded data source files are supported. You must use a configured pool for embedded data sources and the file path must use the UNC format.
- Extract refreshes and live query of Hyper files on a file share are not supported.
- Extract refreshes are not possible for data sources that connect to flat files when the workbook is uploaded directly from a browser.
- Live connections to file-based data aren’t supported.
- Refreshing flat file data using Bridge is not supported for Prep Conductor Flows. To enable successful Prep Conductor Flow refreshes, move the flat file to a location that is accessible by Tableau Cloud directly (Google Drive, Box, Dropbox, etc.).

**Connections to cube-based data**

Cube-based data is not supported.

**Embedded data sources**

Tableau Bridge supports data sources that are embedded in workbooks.

- Live connections for files data such as CSV, text, Excel, statistical (.sas7bdat) aren’t supported.
- The default pool does not support embedded data sources. You must use a pool that has been configured. For more information, see [Configure the Bridge Client Pool](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm).

**Published data sources**

Scheduled extracts of published data sources don’t support multiple pools.

**Tableau Prep Builder**

Starting in version 2025.1, private network connections for Tableau Prep through Tableau Bridge are supported. The Tableau Bridge client must be configured to use a Bridge Client pool (not the default pool). For more information, see [Configure the Bridge Client Pool](https://help.tableau.com/current/online/en-us/to_enable_bridge_live_connections.htm).

You can use a Tableau Bridge Client to connect to and refresh your data in Tableau Cloud. For more information, see "Databases" in the Tableau Cloud section of [Publish a flow from Tableau Prep Builder](https://help.tableau.com/current/prep/en-us/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Starting in version 2026.2, when authoring Tableau Prep flows on Tableau Cloud, you can connect to on-premises SAP HANA data sources that include variables and parameters via Tableau Bridge. For more information, see “Connect to SAP HANA data” in [Connect to Data](https://help.tableau.com/current/prep/en-us/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Bridge does not support the following:

- Running Tableau Prep Conductor to refresh Tableau Prep flows that connect to flat files.
    
    To enable successful Prep Conductor flow refreshes, move the flat file to a location that is accessible by Tableau Cloud directly (Google Drive, Box, Dropbox, etc.).
- [Writing output data to external databases](https://help.tableau.com/current/prep/en-us/prep_save_share.htm#write_to_DB) using Bridge for Prep Conductor flows.
- Connecting to Snowflake.

**User attribute functions**

[User attributes functions](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_user_attributes.html) are not supported in Tableau Bridge workflows.

## Connectors and data types

Bridge supports a combination of connectors that [Tableau Desktop](https://help.tableau.com/current/pro/desktop/en-us/exampleconnections_overview.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-us/to_connect_live_sql.htm#connectors) supports. Unsupported connectors and limitations for connectors and data types are listed below.

**Include External Files**

Include External Files is not supported. See [Connecting to flat files and file-based extracts](#remote-share), below.

**Private cloud data**

In most cases, Tableau Cloud will automatically detect the Bridge client. In some cases, you might need to manually configure your connection to ensure that Bridge is used. For more information, see [Connect to Private Cloud Data](https://help.tableau.com/current/online/en-us/to_bridge_vpc.htm).

**Unsupported connectors**

- Connectors built by third parties that are not on the Tableau Exchange are not supported.
- Some Exchange Connectors are not supported. See section below.
- AWS S3
- Microsoft Analysis Services.
- Microsoft PowerPivot.
- Oracle Essbase.
- SAP NetWeaver Business Warehouse.

**Exchange Connectors**

Tableau Bridge can be used to query data using the select connectors available on the [Tableau Exchange connector page](https://exchange.tableau.com/connectors). The Exchange connectors that are supported are as follows:

- Actian JDBC
- Actian ODBC
- Altinity Connector for ClickHouse
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- dbt Semantic Layer
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Guidanz BI Connector
- Incorta
- Jethro ODBC
- Looker
- MongoDB SQL Interface
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- REST API Connector
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- SharePoint Lists (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, Altinity Connector for ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow, and SingleStoreDB JDBC.

To use Exchange Connectors with Tableau Bridge, follow these steps for each Exchange connector and each Bridge client in the pool that will access the target data source.

1. Download the .taco file from the [Tableau Exchange connector page](https://exchange.tableau.com/connectors).
2. Add the .taco file to the Tableau repository connector directory:
    
    - On Windows: `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - On Linux: `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - For Data Connect, run the following command to create the Connector directory in your base image: `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Follow the instructions on the Tableau Exchange for your connector to download the required driver.
4. Install the driver on the Bridge client.
5. Restart the Bridge client.

**Connectors that don’t support Live connections**

- Google Cloud SQL
- OData
- Progress OpenEdge
- Flat files

**SAP HANA**

Standard configuration is supported.

**Snowflake**

Snowflake isn’t supported when used with virtual connections.

**Data used in a multi-connection data source**

Tableau Bridge can be used to refresh cross-database joined data sources. The database connections defined in the workbook or data source determine how you can publish and keep the data fresh on Tableau Cloud. As long as all the individual data connections are of a type that Tableau Bridge can refresh, then the cross-database joined data source can be refreshed.

**Other Databases**

- Tableau provides limited customer support for connections using JDBC. See [Tableau support for Other Databases (JDBC) connections](https://help.tableau.com/current/pro/desktop/en-us/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections).
- Tableau provides limited customer support for connections using ODBC. See [Tableau support for Other Databases (ODBC) connections](https://help.tableau.com/current/pro/desktop/en-us/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections).

**Web data connectors**

- Bridge is not able to connect to data from Web Data Connector 3.0. For more information, see [Connectors Built with the Web Data Connector 3.0 SDK](https://help.tableau.com/current/pro/desktop/en-us/examples_wdc_connector_sdk.htm).
- The Web Data 2.0 is deprecated as of the 2023.1 release. See [Web Data Connector 2.0](https://help.tableau.com/current/pro/desktop/en-us/examples_web_data_connector.htm).
- Tableau doesn’t support connectors or other programs written to interface with the WDC API.

## Web Authoring with Tableau Bridge

When authoring data views or working directly on the web within Tableau Cloud, Tableau Bridge provides full query support for a wide array of databases and cloud data environments:

- **Named connectors**: You can establish brand-new data connections directly during web authoring sessions for any supported named connectors exposed in the Tableau Cloud connection pane.
- **Non-named / generic connectors**: Web authoring is fully compatible with certain non-named database connectors when modifying content that already points to a functional, pre-existing Bridge-backed architecture. This includes:
    
    - The Edit Data Source option may not be available for all non-named connectors.
    - Editing an embedded data source inside an existing, functioning cloud workbook.

Tableau does not support editing published data sources via web authoring in all scenarios. The limitations are as follows:

- The **Edit Data Source** option may not be available for published data sources that use non-named (generic) connectors. The button appears greyed out.
- Editing a live published data source that contains multiple connections to Bridge data sources is not currently supported and will result in an error.

### Bridge agent requirements

An active Bridge client must be connected and assigned to a pool for web authoring sessions to function. If an agent is unavailable, Tableau Cloud may attempt a direct connection to the database.

This fallback behavior can:

- Trigger generic connection errors that obscure the true cause (a missing or offline Bridge agent).
- Cause unexpected failures for organizations requiring all traffic to route through Bridge for private network security.

To prevent unexpected errors, verify that at least one Bridge client is online and pooled before starting a web authoring session.

### Operational prerequisites

To ensure seamless web edit functionality, site admins must verify the following baseline prerequisites:

- Routing rule alignment: In all scenarios, the targeted database domain or host address must be actively registered within an explicitly defined Bridge named pool.
- Driver availability: For database editing scenarios, the matching database drivers required by your target infrastructure must be manually installed directly on the physical host machine running the active Bridge client.
- Proxy and network rules: In specialized or restricted private cloud configurations, you may need to publish the data sources. See [Connect to Private Cloud Data](https://help.tableau.com/current/online/en-us/to_bridge_vpc.htm) for more information.
- Session timeout limits: All web authoring interactions, data querying sessions, and heavy analytical modifications on the web remain subject to standard Tableau Cloud operational guardrails, including a 2-hour processing timeout.

### Errors during web authoring with Bridge

Error messages displayed during web authoring failures may not clearly indicate a Bridge related issue. Common scenarios are as follows:

- A network or login timeout error (for example, "A network-related or instance-specific error has occurred" or "Login timeout expired") can indicate that Tableau Cloud fell back to a direct connection attempt instead of routing through Bridge. Verify that your Bridge client is connected and assigned to the correct pool.
- A **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POO**L error indicates that no Bridge agents are assigned to the named pool configured for your site. Assign an active Bridge client to resolve this.
- If the **Edit Data Source** button is greyed out, the data source uses a non-named connector for which editing via web authoring is not currently supported.

## Bridge for Linux

Tableau Bridge supports a Linux-based operating system designed for container workloads. Limitations and differences include:

- Bridge for Linux does not support legacy schedules.
- Bridge for Linux runs in the background, which is the equivalent to Service mode in Tableau Bridge on Windows.
- To save log files, copy the files or folders between your docker container and your local file system.
- Currently, Bridge for Linux is installed by running commands in a running container using Docker executables.
- Bridge for Linux does not support Window integrated authentication.
- Bridge for Linux only supports Exchange Connectors that have a Linux Driver.

### Connecting to flat files and file-based extracts

As of February 2025 release, you can configure Bridge for Linux to connect to remote shares.

Unlike workbooks, which can sometimes "Include External Files" as a static upload, published data sources connected to flat files require Tableau Bridge for all refresh activity:

- Tableau Cloud does not support embedding physical flat files within a standalone published data source.
- When publishing, ensure the data source points to a full UNC path (e.g., \\\\InternalServer\\Data\\file.xlsx). If "Include External Files" is selected during the publishing of a standalone source, it may cause Bridge to look for the file in a temporary cloud directory that does not exist, leading to refresh failures.

Always leave "Include External Files" unchecked when publishing standalone data sources intended for Bridge refresh.

![](/tableau/current/en-us/online/en-us/Img/to_bridge_liinux_map_drive_557x470.png "to")

#### Configure remote share

1. Create and set access permissions on the remote share. For example, `SharedWB_1`. The resulting UNC path for this computer, host1, would be `//host1/SharedWB_1`.
2. On the host computer where you are running the Bridge client, mount the remote share on the local file system. For example, `/mnt/remotes/H1_WB`.
3. In a text file create a UNC map using the format: `//<remote UNC>:/<local mount>`. For example, `//host1/SharedWB_1:/mnt/remotes/H1_WB`.
4. Configure the remote share for the Docker contain by including the following content in the Docker file. The example remote share configuration below corresponds to the diagram above.
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    The Bridge client periodically reads from the UNC map file to check for changes. To avoid Bridge restarting after changes, keep your mounted directories and location of the UNC map file in the same directory.
5. Run the following to finish the configuration:
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## Authentication

The connected client option must be enabled for the site to allow Bridge clients to run unattended and, if enabled, support multi-factor authentication with Tableau authentication. If connected clients are disabled for the site, Bridge can only support Tableau username and password authentication.

**OAuth**

- Tableau Bridge for Windows and Bridge for Linux do not support OAuth for Azure SQL, Azure Synapse, and Dremio.
- OAuth with embedded data sources and published data sources for Google Drive and OneDrive is supported.
- When using your own identity provider (IdP) with the Amazon Athena connector, you must set up the OAuth client configuration file. See [Use your own identity provider with Amazon Athena](https://help.tableau.com/current/pro/desktop/en-us/amazon_athena_idp.htm).

**Windows Authentication**

The Windows user account must be a member of the local admin group to run the client in service mode. If the user isn’t a local admin, they can run the Bridge client in Application mode, but they must remain logged in to the Windows machine.

**Kerberos**

Bridge on Windows supports Integrated Windows authentication through the "run-as" account, for both files and some databases.

**Note:**Tableau Bridge does not support SQL impersonation using Initial SQL.

## Other articles in this section