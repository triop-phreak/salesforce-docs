---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b860d8cf8fdef58acaea44af894f0fb921f18616f385e782645deac6956e44b6
title: PostgreSQL Connector - Tableau
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_postgresql.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_postgresql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fb6c4090f8a003f83b8181698e328445368e2582a4048c0878fb4aaf3162d19
description: Connect Tableau to a PostgreSQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# PostgreSQL

This article describes how to connect Tableau to a PostgreSQL database and set up the data source.

## Before you begin

Before you begin, gather this connection information:

- The name of the server that hosts the database you want to connect to
- Database name
- Port number (the default is 5432)
- Authentication method: Integrated Authentication or username and password
- Are you connecting to an SSL server?
- (Optional) Initial SQL statement to run every time Tableau connects

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select PostgreSQL. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server that hosts the database that you want to connect to.
    2. Enter the port number in the **Port** field. The default is 5432.
    3. Enter the name of the database.
    4. Select how you want to sign in to the server. Specify whether to use Integrated Authentication or User Name and Password. If the server is password protected, and you aren’t in a Kerberos environment, you must enter the username and password.
        
        **Note:** If you're using a Mac that isn’t attached to the domain correctly, the Mac won't know that Kerberos is being used in the domain, and the Authentication dropdown list isn't available.
        
        Select the Required SSL check box when connecting to an SSL server.
    5. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
    6. Select Sign In.
        
        If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Under Table, select a table or use the text box to search for a table by name.
        
        Starting with Tableau version 2019.2, you can connect to spatial columns. For more information, see [Connect to Spatial Data in a Database](https://help.tableau.com/current/pro/desktop/en-us/maps_spatial_sql.htm).
    3. Drag the table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

**Note:** We don't recommend using [pgBouncer](https://www.pgbouncer.org/config.html) since Tableau relies on stateful connections. If you must use pgBouncer with Tableau, then you must configure it in the following way.

`server_reset_query=DISCARD ALL` (the default)

By default, pgBouncer runs `server_reset_query` only in session pooling mode (`pool_mode=session`), which is its default mode. It does not run `server_reset_query` in transaction (`pool_mode=transaction`) or statement (`pool_mode=statement`) pooling modes.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.