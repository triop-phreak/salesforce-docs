---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b791dc3fcb12db8ad9c728a809142b4395e98d6f74cd7c4d05e4e7fe3b27191d
title: Oracle Netsuite
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9c5750c45232a194e9471c510da8bda14a28b8c4b5bca466cdcf4abba075f93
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

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/en-gb/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Oracle NetSuite. For a complete list of data connections, select More under To a Server. Then do the following:

1. Enter the Application ID.
2. Enter the Authentication information.
3. Select Sign In.
**Note**: If Tableau can’t make the connection, verify that your credentials are correct. If you still can’t connect, contact your database or network administrator.

3. On the data source page, complete the following steps:

a. (Optional) Select the data source name at the top of the page, and then enter a unique data source name.

b. From the Database drop-down list, select a database.

c. Under Table, select a table or use the search field to search for a table by name.

d. Drag a table to the canvas, and then select the sheet tab to start your analysis.

## See also

- [Set Up Data Sources](https://help.tableau.com/v0.0/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/v0.0/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.