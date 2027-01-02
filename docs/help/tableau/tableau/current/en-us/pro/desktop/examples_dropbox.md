---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 171ee6f58254c3c3fdd88275bb6c2a179538544e37700d1afd124157efa10a82
title: Dropbox
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a962017c30ee1f392b2406decaeb36950dd0fd6035bfa22edcccd4a5614e793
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
        
        **Note:** This connector might not support all file types. Unsupported file types are grayed out.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Select the sheet tab to start your analysis.

Note: Tableau doesn't support pivot tables in Dropbox.

## Use Data Interpreter to clean your data

If Tableau detects that it can help optimize your data source for analysis, it prompts you to use Data Interpreter. Data Interpreter can detect sub-tables that you can use and remove unique formatting that might cause problems later on in your analysis. For more information, see [Clean Data from Excel, CSV, PDF, and Google Sheets with Data Interpreter](https://help.tableau.com/current/pro/desktop/en-us/data_interpreter.htm).

## Troubleshoot Dropbox issues

### Connections to multiple accounts

When using web authoring or publishing to the web, you cannot use multiple Dropbox accounts in the same workbook. You can have multiple Dropbox account connections in Desktop.

### Web authoring with Internet Explorer 11 and Edge

In Internet Explorer 11 and Edge, you cannot access a server using an unsecured connection (http). Use a secure connection (https) or switch to another browser.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.