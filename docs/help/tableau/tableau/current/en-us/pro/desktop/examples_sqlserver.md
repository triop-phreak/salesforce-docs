---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7911de584ced7413a0f945647d0bedd746e53b551c114340645f754ad5d82909
title: Microsoft SQL Server
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_sqlserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_sqlserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6f86af9d66e6b1a9de62d376fa063799105377ea36bc601f066134427eb748c
description: Connect Tableau to a Microsoft SQL Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# Microsoft SQL Server

This article describes how to connect Tableau to a Microsoft SQL Server database and set up the data source.

Note: Use the Microsoft SQL Server connector to connect to Microsoft SQL Server Parallel Data Warehouse (PDW), Microsoft Azure Synapse Analytics (formerly Azure SQL Data Warehouse), or Microsoft Azure SQL Database. This connector does not support Microsoft Entra ID (formerly Azure Active Directory) authentication. To sign in to Azure SQL Database or Azure Synapse Analytics with Microsoft Entra ID, use the Azure SQL Database or Azure Synapse Analytics connector instead. For more information, see [Azure SQL Database](https://help.tableau.com/current/pro/desktop/en-us/examples_azure_sql_database.htm) and [Azure SQL Synapse Analytics](https://help.tableau.com/current/pro/desktop/en-us/examples_azure_sql_dw.htm).

## Before you begin

Before you begin, gather this connection information:

- Name of the server you want to connect to
- (Optional) Port number if you want to connect to a non-default port
- (Optional) Database name if you want to connect to a contained database
- Authentication method: Windows Authentication or user name and password
- Are you connecting to an SSL server?
- Do you want to set the database isolation level to read uncommitted data?
- (Optional) Initial SQL statement to run every time Tableau connects

## Driver required

This connector requires a driver to talk to the database. If the required driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

The required driver depends on your operating system. On a Mac, it depends on whether you installed the Intel version or the Apple silicon version of Tableau, not on your computer's processor:

- **Windows**: Microsoft ODBC Driver 18, 17, or 13 for SQL Server; SQL Server Native Client 11.0 or 10.0; SQL Native Client; or the legacy “SQL Server” driver.
- **Linux**: Microsoft ODBC Driver 18 or 17 for SQL Server, or FreeTDS.
- **Mac (Intel version of Tableau)**: the Simba SQL Server ODBC driver.
- **Mac (Apple silicon version of Tableau)**: the Microsoft JDBC Driver for SQL Server. Tableau does not install this driver and does not display a message when it is missing.

To install the Microsoft JDBC Driver for SQL Server for the Apple silicon version of Tableau:

1\. Download and extract the driver from [Download Microsoft JDBC Driver for SQL Server](https://learn.microsoft.com/en-us/sql/connect/jdbc/download-microsoft-jdbc-driver-for-sql-server?view=sql-server-ver17) on the Microsoft website.

2\. Copy the `.jar` file whose name ends in `jre11.jar` to the `~/Library/Tableau/Drivers folder`.

3\. Restart Tableau.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Microsoft SQL Server. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server you want to connect to.
        
        To connect to a non-default port, use the `<server name>, <port number>` format when entering the server name. For example, `ExampleServer, 8055`.
    2. (Optional) Enter a database name if you want to connect to a contained database.
    3. Select how you want to sign in to the server. Specify whether to use Windows Authentication or a specific user name and password. If the server is password protected, and you are not in a Kerberos environment, you must enter the user name and password.
        
        Select the Require SSL check box when connecting to an SSL server.
    4. Specify whether to Read uncommitted data. This option lets Tableau run at the read-uncommitted isolation level. Long queries from other transactions, including extract refreshes, can lock the database and delay Tableau's transactions. Select this option to allow queries to read rows that have been modified by other transactions even when they have not been committed yet. When this option is cleared, Tableau uses the default isolation level specified by the database.
    5. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
    6. Select Sign In.
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
        
        **Note for Ubuntu users**: If you have problems making SSL connections on an Ubuntu distribution, you may need to configure the CA certification paths. For more information, see [Configure SSL for JDBC Connections](https://help.tableau.com/current/pro/desktop/en-us/jdbc_ssl_config.htm).
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Database drop-down list, select a database or use the text box to search for a database by name.
    3. Under Table, select a table or use the text box to search for a table by name.
        
        You can also specify a stored procedure in the database. For more information about stored procedures, including a list of constraints specific to SQL Server databases, see [Use a Stored Procedure](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_stored_procedures.htm).
    4. Drag the table or stored procedure to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm). You can also use Custom SQL to perform advanced spatial analysis on spatial columns in Microsoft SQL Server. For more information, see [Use Custom SQL and RAWSQL to perform advanced spatial analysis](https://help.tableau.com/current/pro/desktop/en-us/maps_spatial_sql.htm#Use).

**Note:** Tableau Desktop does not support the Microsoft SQL Server TIME data type. Fields of this data type are not imported and do not appear in Tableau Desktop. If included in stored procedures, TIME data type fields will not appear in Tableau Desktop. For more information, see [Use a Stored Procedure](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_stored_procedures.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## Connecting to high availability clusters

When making a connection to a SQL server that’s part of a high availability cluster, it may be useful to customize your connection to use the `MultiSubnetFailover` parameter. If a connection is lost, this parameter can allow your connection to be re-established quicker by attempting to connect to all specified IP addresses for the server in parallel until a connection is made.

To do this, create a TDC file (or update your existing TDC file) to customize the connection string and ODBC extras customizations used. You’ll need to include the following customization:

<customization name='odbc-connect-string-extras' value='MultiSubnetFailover=yes;' />

For more information on configuring this option for your SQL Server connection, see [Customize Connection String for Native Connectors](https://help.tableau.com/current/pro/desktop/en-us/connect_string_custom.htm) and [Customize and Tune a Connection](https://help.tableau.com/current/pro/desktop/en-us/connect_customize.htm).

To learn more about optimizing your connection to high-availability clusters, see [High Availability and Disaster Recovery - ODBC Driver for SQL Server](https://learn.microsoft.com/en-us/sql/connect/odbc/odbc-driver-support-for-high-availability-disaster-recovery?view=sql-server-ver17) on the Microsoft website.

**Note**: When using ODBC extras customizations on Tableau Server, the parameters (in this case, `MultiSubnetFailover`) must be added to the ODBC extras allowlist. For instructions, see [Customize Connection String for Native Connectors](https://help.tableau.com/current/pro/desktop/en-us/connect_string_custom.htm). Tableau Cloud already supports this driver property when publishing a workbook that includes a TDC from Tableau Desktop.

## Resolve "Worksheet Unavailable" error message

When you open a workbook, you may see a “Worksheet Unavailable” error message and then, when you select Edit Connection, you are prompted to provide your sign-in credentials. This error typically displays under one of two circumstances:

- You don't have access to a data connection used in the workbook.
- Your credentials are invalid, for example, your password has expired.

To resolve, verify that your sign-in credentials are correct. If they are, contact the Tableau administrator to ask about access to the data connection.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.

[Connect to Spatial Data in a Database](https://help.tableau.com/current/pro/desktop/en-us/maps_spatial_sql.htm)