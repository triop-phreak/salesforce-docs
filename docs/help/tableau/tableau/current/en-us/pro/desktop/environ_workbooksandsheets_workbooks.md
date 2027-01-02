---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92dec88261a640d99b6d2f3bd1dbd27c6cf98d3a8e4649f08bc5e80ae1ea29f0
title: Create or Open Workbooks
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f028f48eb99ff1926d65dfc6da9aef2944ddbef076f1ce2a4942a1e324ff8bb9
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Create or Open Workbooks

A workbook contains one or more sheets, each of which can be a worksheet, dashboard, or story. You can use workbooks to organize, save, share, and publish your results.

- [Create or open a workbook](#open-workbook-windows)
- [Open a workbook that has an unsupported data connection on the Mac](#open-workbook-mac)
- [Open a published workbook from the server](#open-from-server) locally

## Create or open a workbook

When you open Tableau, a new, blank workbook opens automatically.

**To create a new workbook**, select File \> New

**To open an existing workbook**, click the thumbnail image of the workbook on the start page.

You can open multiple workbooks simultaneously. Each workbook appears in its own window.

**Note:** When you open multiple workbooks in Tableau Desktop on the Mac, multiple instances of the application are created, each with its own icon in the Dock. This differs from typical Mac application behavior, where one instance of the application handles all open documents.

## Open a workbook that has an unsupported data connection on the Mac

When working in Tableau Desktop on the Mac, you might need to open a Windows workbook that contains data sources that are not supported in Tableau Desktop on the Mac. To do so, follow the steps below:

1. In Tableau Desktop on Windows, save the workbook as an extract. To create and save an extract, on the Data menu, select a data source, and then select Extract Data.

![Extract data path on Mac OS.](/tableau/current/en-us/pro/desktop/en-us/Img/extract_data_macQSG.png)

3. Open the extract file (.hyper) you saved in Tableau Desktop on your Mac.

## Open a published workbook from the server

If you have been granted the Download/Save A Copy permission for a published workbook, you can use Tableau Desktop to open the workbook from the server. When you open a workbook from the server and make changes, you can save it to your computer or, if you have been allowed the Edit permission, you can save the changes directly on the server.

**To open a workbook from the server**

1. Select Server > Open Workbook.
    
    ![A drop-down menu with choices to sign out, open a workbook, publish a workbook, create a user filter, and access Tableau Public.](/tableau/current/en-us/pro/desktop/en-us/Img/open1.png)
2. If you are not already signed in to Tableau Server or Tableau Cloud, do so at the prompt.
    
    If you’re not sure how to sign in to the server you use, see [Sign in to Tableau Server or Tableau Cloud from Tableau Desktop](https://help.tableau.com/current/pro/desktop/en-us/sign_in_server.htm).
3. In the Open Workbook from Tableau Server dialog box, select the workbook you want to open, and then click Open.
    
    **Tip:** You can use the Find drop-down list or the Search box to browse or search for the workbook you want. Or search all workbooks on the site or find by tags, publisher, project, or workbooks that you published.