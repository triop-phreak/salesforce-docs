---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14cba49da8c497ccec9115c8d2818800041eccc62688f4e140988eccb2719314
title: Oracle Netsuite
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9f3c2b9c61e1f50ae3ee5b74f7f925e74db6d2a0be15a14b09fe41b48db401f
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Skip to main content](#main-content)

# Oracle NetSuite

This article describes how to connect Tableau to Oracle NetSuite and set up the data source.

## Before you begin

Before you begin, gather this connection information:

- Environment Account ID.
- Authentication information

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Oracle NetSuite. For a complete list of data connections, select More under To a Server. Then do the following:

1. Enter the Application ID.
2. Enter the Authentication information.
3. Select Sign In.
**Note**: If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, contact your database or network administrator.

3. On the data source page, complete the following steps:

a. (Optional) Select the data source name at the top of the page, and then enter a unique data source name.

b. From the Database drop-down list, select a database.

c. Under Table, select a table or use the search field to search for a table by name.

d. Drag a table to the canvas, and then select the sheet tab to start your analysis.

## See also

- [Set Up Data Sources](https://help.tableau.com/v0.0/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/v0.0/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.