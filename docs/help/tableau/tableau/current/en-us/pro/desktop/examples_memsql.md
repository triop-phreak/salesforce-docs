---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a124458f5a1d2eea7fab2f702a1f27c9663500df852a13670f2bcd8fadcc9549
title: SingleStore
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_memsql.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_memsql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae3b135bc114fbc0362e096d5c030c52be96812468a904ce652a404cb3d2561b
description: Connect Tableau to a SingleStore (formerly MemSQL) database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# SingleStore

This article describes how to connect Tableau to a SingleStore database and set up the data source.

**Note:** SingleStore was [formerly named MemSQL](https://www.singlestore.com/blog/revolution/).

## Before you begin

Before you begin, gather this connection information:

- Name of the server that hosts the database you want to connect to
- User name and password
- Are you connecting to an SSL server?
- (Optional) Initial SQL statement to run every time Tableau connects

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select SingleStore. For a complete list of data connections, select More under To a Server. Then do the following:

1. Enter the name of the server that hosts the database.
2. Enter the user name and password.
3. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
4. Select Sign In.
    
    Select the Require SSL check box when connecting to an SSL server.
    
    If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.

3. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. From the Databasedrop-down list, select a database or use the text box to search for a database by name.
    3. Under Table, select a table or use the text box to search for a table by name.
    4. Drag a table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.