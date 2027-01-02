---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5078f622114ca233f8608319e99d561a6f8e1ab1e2ed030cac3310e6e92ab869
title: SAP SuccessFactors
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d1617d7478ad7203076c91be6196fd2999e7552df87f2741df0c3d8af8295cd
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

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/en-gb/support/drivers) page where you can find driver links and installation instructions.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select SuccessFactors. For a complete list of data connections, select More, under To a Server. Then do the following:
    
    1. Enter the application ID.
    2. Enter the authentication information.
    3. Select **Sign In.**
    
    **Note:** If Tableau can’t make the connection, verify that your credentials are correct. If you still can't connect, contact your network administrator or database administrator.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users figure out which data source to connect to.
    2. From the **Database** drop-down list, select a database.
    3. Under **Table**, select a table or use the search field to search for a table by name.
    
    ## See also
    
    - [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
    - [Build Charts and Analyse Data](https://help.tableau.com/current/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.