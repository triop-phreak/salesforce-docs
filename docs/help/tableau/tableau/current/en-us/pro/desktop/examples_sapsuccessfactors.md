---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df6c7cf9122a784464b62bb2cac84ff2688b2c18bd5d2bc547e5de988bb79f3c
title: SAP SuccessFactors
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25ddf5258647b65a3b862022fec2ca36aef1f9a321452c10cdc25e272eafd688
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# SAP SuccessFactors

This article describes how to connect Tableau to the SAP SuccessFactors application and set up the data source.

## Before you begin

Before you begin, gather the followingconnection information:

- Environment Account ID
- Authentication information

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select SuccessFactors. For a complete list of data connections, select More, under To a Server. Then do the following:
    
    1. Enter the application ID.
    2. Enter the authentication information.
    3. Select **Sign In.**
    
    **Note:** If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, contact your network administrator or database administrator.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users figure out which data source to connect to.
    2. From the **Database** drop-down list, select a database.
    3. Under **Table**, select a table or use the search field to search for a table by name.
    
    ## See also
    
    - [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
    - [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.