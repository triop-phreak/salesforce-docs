---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50abf96402e2ac838e980c13a36f09eaceb7f21312ce7a48a1335c919e1c247d
title: IBM Netezza Performance Server
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/examples_netezza.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/examples_netezza.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a48d1ff6c535ce9f8e3acde2dab6f00945eeaf2639eedccf879072113102b62
description: Connect Tableau to an IBM Netezza Performance Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# IBM Netezza Performance Server

This article describes how to connect Tableau to an IBM Netezza Performance Server database and set up the data source.

## Before you begin

Before you begin, gather this connection information:

- Name of the server that hosts the database you want to connect to
- Database name
- User name and password
- Are you connecting to an SSL server?
- (Optional) Initial SQL statement to run every time Tableau connects

Use this connector with Tableau Desktop on a Windows computer.

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select IBM Netezza Performance Server. For a complete list of data connections, select More under To a Server. Then do the following:
    
    1. Enter the name of the server that hosts the database.
    2. Enter the name of the database that you want to connect to.
    3. Enter the user name and password.
        
        Select the Require SSL option when connecting to an SSL server.
    4. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/v0.0/pro/desktop/en-us/connect_basic_initialsql.htm).
    5. Select Sign In.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Under Table, select a table or use the text box to search for a table by name.
    3. Drag a table to the canvas, and then select the sheet tab to start your analysis.
        
        Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/v0.0/pro/desktop/en-us/customsql.htm).

## See also

- [Set Up Data Sources](https://help.tableau.com/v0.0/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/v0.0/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.