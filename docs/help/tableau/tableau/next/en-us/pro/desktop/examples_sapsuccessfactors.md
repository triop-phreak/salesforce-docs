---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 340f338f94d304fd0f790c62341a0ef784a19064eaab6c9bf0927bc90ea0ebf4
title: SAP SuccessFactors
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e675a2b802a313230f99f724a674542b2dfdb8281d40a625b82d39eb89c7b0f3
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
    
    - [Set Up Data Sources](https://help.tableau.com/v0.0/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
    - [Build Charts and Analyze Data](https://help.tableau.com/v0.0/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.