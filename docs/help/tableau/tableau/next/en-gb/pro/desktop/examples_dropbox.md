---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 074ca1e79ed267b6694e2196b2f82ad06fefb2569de163364d593e97528fb107
title: Dropbox
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ab0e35eae17d49dacfa535eccd7018c6c8642d43e4ce353a9069c3eecf6e3bd
description: Connect Tableau to Dropbox data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Skip to main content](#main-content)

# Dropbox

This article describes how to connect Tableau to Dropbox data and set up the data source.

**Note:** "Team" folders are currently unavailable through the Dropbox connector.

## Before you begin

Before you begin, get the email address and password for your Dropbox account.

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Dropbox. For a complete list of data connections, select More under To a Server. In the tab Tableau opens in your default browser, do the following:
    
    1. Enter your email and password and then select Sign in.
    2. Select Allow to let Tableau Desktop access your Dropbox files and folders.
    3. Close the browser window when notified to do so.
    4. Search for or select the file to connect to, and then select Connect.
        
        **Note:** This connector might not support all file types. Unsupported file types are greyed out.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Select the sheet tab to start your analysis.

Note: Tableau doesn't support pivot tables in Dropbox.

## Use Data Interpreter to clean your data

If Tableau detects that it can help optimise your data source for analysis, it prompts you to use Data Interpreter. Data Interpreter can detect sub-tables that you can use and remove unique formatting that might cause problems later on in your analysis. For more information, see [Clean Data from Excel, CSV, PDF and Google Sheets with Data Interpreter](https://help.tableau.com/v0.0/pro/desktop/en-gb/data_interpreter.htm).

## Troubleshoot Dropbox issues

### Connections to multiple accounts

When using web authoring or publishing to the web, you cannot use multiple Dropbox accounts in the same workbook. You can have multiple Dropbox account connections in Desktop.

### Web authoring with Internet Explorer 11 and Edge

In Internet Explorer 11 and Edge, you cannot access a server using an unsecured connection (http). Use a secure connection (https) or switch to another browser.

## See also

- [Set Up Data Sources](https://help.tableau.com/v0.0/pro/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/v0.0/pro/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.