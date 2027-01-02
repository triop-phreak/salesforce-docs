---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5f960bd9dacb300ee9be81bc5acd891dacbebea5ace16c56ea4d75b1b172bef
title: Qubole Presto (deprecated)
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33cec0ac490ad9b9bc9830ab9fa030e0b72ad218855983b6e2fdbe77263c8493
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# Qubole Presto (deprecated)

This article describes how to connect Tableau to Qubole Presto and set up the data source.

**Important:** As of 2026.2, the Qubole Presto connector has been deprecated and will be retired in a future release. You can use the connector until it’s been retired. Once the connector is retired, it’s removed from the Tableau user interface and any data sources using the connector will no longer work as expected. Typically, a deprecated connector will be retired 1–2 releases after it is deprecated.

## Before you begin

Before you begin, gather this connection information:

- End Point- end point URL based on the region where you have the Qubole account
- Catalog name ('hive' is the default)
- Cluster label
- Password (API token)
- (Optional) Initial SQL statement to run every time Tableau connects

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Qubole Presto. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the End Point.
        
        **Note:** Advanced user can use additional properties in the **Endpoint** field; for example: `https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`  
        For more information, see the "Additional Properties (Optional)" section of the [Setting the JDBC Connection String](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html) topic on the Qubole website.
    2. Enter the Catalog name.
    3. Enter the Cluster Label.
    4. Enter the Password, which is an API token.
    5. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
    6. Select Sign In.
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Under Schema, select a schema or use the text box to search for a schema by name.
    3. Under Table, select a table or use the text box to search for a table by name.
    4. Drag the table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.