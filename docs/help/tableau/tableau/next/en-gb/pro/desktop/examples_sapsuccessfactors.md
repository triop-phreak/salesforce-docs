---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b3a2e3edf3e8e616337e728c26477f90de545de58d74f8022eff9a7d19f58e5
title: SAP SuccessFactors
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bae5a2ff38e369396e8d4226fd62b6368f5fee92a2b3c4974ba5d7d8b38d0275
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
    
    - [Set Up Data Sources](https://help.tableau.com/v0.0/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
    - [Build Charts and Analyse Data](https://help.tableau.com/v0.0/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.