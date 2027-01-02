---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc531c101dd82b4f843ab50e0d6a477d2c671252181f9029506fdd8517a43f06
title: Close Data Sources
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/close_connection.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/close_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60aa8269ceb6b18bd4803df0bf397da06210c8eedc0a76e0c71a961f28549cfd
description: Understand how closing a data source disconnects Tableau without modifying the data.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Close Data Sources

You can close a data source at any time. Doing so does not modify the data source. Instead, it disconnects Tableau from the data so that you can no longer query it. Additionally, the data source is cleared from the Data pane and all open worksheets associated with the data source are cleared. If you accidentally close a data source, use the Undo button to reopen it. Close a data source by doing one of the following:

- Right-click (control-click on a Mac) the data source at the top of the Data pane and select Close.
    
    ![The Close menu option on the Edit Data Source dropdown menu.](/tableau/next/en-us/pro/desktop/en-us/Img/close_connection1.png)
- Select a data source on the Data menu and then select Close.
    
    ![The Close menu option for a data source on the Data dropdown menu.](/tableau/next/en-us/pro/desktop/en-us/Img/close_connection2.png)

**Note:** When authoring on the web, the data source cannot be used by any worksheets for you to be able to close the data source.