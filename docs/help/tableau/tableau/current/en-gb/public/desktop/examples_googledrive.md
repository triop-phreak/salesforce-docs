---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 032af3df70b4fb69350e18d9d416220acb799162cc2d4abf436a4f74e77568ed
title: Google Drive
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/examples_googledrive.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/examples_googledrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17f90c1aedb7018eaeaf092151ae0afc6c6c64e2e1348a991fe4e10c1f52748e
description: Connect Tableau to Google Drive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Prep
---
[Skip to main content](#main-content)

# Google Drive

This article describes how to connect Tableau to Google Drive and set up the data source.

**Note:** Google Drive supports shared files as of 2023.1.

## Before you begin

Before you begin, gather this connection information:

- Google email address and password

## Make the connection and set up the data source

1. Start Tableau and under Connect, select Google Drive. For a complete list of data connections, select More under To a Server. In the tab Tableau opens in your default browser, do the following:
    
    1. Sign in to Google Drive using your email or phone, and then select Next to enter your password. If multiple accounts are listed, select the account that has the Google Drive data you want to access and enter the password, if you're not already signed in.
    
    ![Google Drive sign-in screen.](/tableau/current/en-gb/public/desktop/en-gb/Img/example_googlesheets_signin.png)
    
    3. Select Allow so that Tableau Desktop can access your Google Drive data.
    4. Close the browser window when notified to do so.
    5. Select a file from the list or use the text box to search for a file by name or URL, and then select **Connect**. You can also select a file under the Shared with me or Shared drives tab."
        
        ![Connect data on Google Drive to Tableau.](/tableau/current/en-gb/public/desktop/en-gb/Img/connect_to_google_drive.png)
        
        **Note:** This connector might not support all file types. Unsupported file types are greyed out.
2. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data figure out which data source to connect to.
    2. If your Google Drive file has one table, select the sheet tab to start your analysis.

## About .ttde and .hhyper files

You might notice .ttde or .hhyper files when navigating your computer's directory. When you create a Tableau data source that connects to your data, Tableau creates a .ttde or .hhyper file. This file, also known as a shadow extract, is used to help improve the speed your data source loads in Tableau Desktop. Although a shadow extract contains underlying data and other information similar to the standard Tableau extract, a shadow extract is saved in a different format and can't be used to recover your data.

**Note**: .tde files are no longer supported for Tableau versions beyond 2024.2. All extracts are now in .hyper format.

## Troubleshoot Google Drive issues

**Note:** The embedded password feature is disabled for Google Drive. You can use embedded <username> instead.

### Data limit in Google Drive

Google Drive supports a limited number of cells (in the millions) for spreadsheets that are created in or converted to Google Sheets. For more information, see [Files you can store in Google Drive](https://support.google.com/drive/answer/37603) in the Google Drive Help.

### Connections to multiple accounts

When using web authoring or publishing to the web, you cannot use multiple Google Drive accounts, even when using different connections. You can have multiple Google Drive account connections in Desktop.

### Web authoring with Internet Explorer 11 and Edge

In Internet Explorer 11 and Edge, you cannot access a server using an unsecured connection (http). Use a secure connection (https) or switch to another browser.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/public/desktop/en-gb/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyse it.
- [Build Charts and Analyse Data](https://help.tableau.com/current/public/desktop/en-gb/design_and_analyze.htm) – Begin your data analysis.