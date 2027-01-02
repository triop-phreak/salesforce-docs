---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 770cc16d5a12e79354568aa28f755a04e2f124f2ec65dd25a20800539779b643
title: Upload Workbooks to a Tableau Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/upload.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/upload.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d36b53d9942ff2169177a7dc8082d87b6d5e266a968720364adf9c63b0c592c4
description: Upload workbooks directly to a Tableau Cloud or Tableau Server site.
---
[Skip to main content](#main-content)

# Upload Workbooks to a Tableau Site

Most workbooks you encounter in a Tableau Cloud or Tableau Server site are created and published to the web using Tableau Desktop, or are created directly on the web. When Desktop is unavailable, you can upload Tableau workbooks and Tableau packaged workbooks directly to your Tableau Cloud or Tableau Server site if you have a Creator and Explorer (can publish) site role.

## Upload a new workbook to a Tableau site

To upload a workbook:  

1. Sign in to a site on Tableau Cloud or Tableau Server.
2. From the Home or Explore pages, select New > Workbook Upload.
    
    ![A menu with options to create a new project, workbook, or flow, or to upload an existing workbook.](/tableau/current/en-us/pro/desktop/en-us/Img/uploadworkbook.png)
3. In the dialog that opens, do either of the following:
    
    - Select Choose a file to select a .twb or .twbx file from your computer
    - Drag and drop a file into the upload area of the dialog.
    
    Files must be 50 MB or smaller to be uploaded.
    
    ![A dialog box for uploading a workbook.](/tableau/current/en-us/pro/desktop/en-us/Img/uploadworkbook_dialog.png)
4. In the Name field, enter a name for your workbook. By default, the workbook will retain the name of the file.
5. Choose a project where your workbook will be published, or leave as is to publish the workbook to the Default project.
    
    **Note**: You’ll see a warning if the project already contains a workbook with the same name. You can override an existing workbook, or update the Name field to something else.
6. Optionally, add a workbook description or select Show sheets as tabs to provide tab-based navigation.
    
    How sheet tabs are configured also impacts permissions. When a workbook shows sheets as tabs, workbook-level permission rules are applied to the sheets. When the sheets are not shown as tabs, any changes made to workbook permissions do not apply to the individual sheets (aka views). View-level permissions must be set independently. For more infomation, see the [Set Content Permissions](https://help.tableau.com/current/server/en-us/permissions.htm#set-permissions) tab in the [Permissions](https://help.tableau.com/current/server/en-us/permissions.htm) topic for more information.
7. Select Upload.

If the workbook is overwriting an existing workbook, confirm that you’d like to overwrite, or select Cancel to rename.

9. When the workbook uploads successfully, you’re directed to the first sheet of the workbook.

**Note**: Uploading publishes every sheet in the workbook. To limit publishing to specific sheets, use Tableau Desktop to upload.

## Permissions and data source connections

To upload a workbook, you must have permission to publish to the site and the project.

If your workbook uses an embedded data source that requires a password, you can embed credentials after you publish the workbook.

To edit the data source connection after uploading and publishing a workbook:

- Open the workbook for editing, select the Data Source tab, and select Edit Connection.
- From the Data Sources tab, select the Actions menu (...) and select Edit Connection.