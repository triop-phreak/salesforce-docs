---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c95053e1526295659123615447ebb689841c633aa2b00210f468ca3465c24ef6
title: Close Data Sources
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/public/desktop/close_connection.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-gb/close_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca13244b1a8799bee927cc53e10731aa495228ffb4de36eb22f2d2120fcb7552
description: Understand how closing a data source disconnects Tableau without modifying the data.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Close Data Sources

You can close a data source at any time. Doing so does not modify the data source. Instead, it disconnects Tableau from the data so that you can no longer query it. Additionally, the data source is cleared from the Data pane and all open worksheets associated with the data source are cleared. If you accidentally close a data source, use the Undo button to reopen it. Close a data source by doing one of the following:

- Right-click (control-click on a Mac) the data source at the top of the Data pane and select Close.
    
    ![The Close menu option on the Edit Data Source dropdown menu.](/tableau/next/en-gb/public/desktop/en-gb/Img/close_connection1.png)
- Select a data source on the Data menu and then select Close.
    
    ![The Close menu option for a data source on the Data dropdown menu.](/tableau/next/en-gb/public/desktop/en-gb/Img/close_connection2.png)

**Note:** When authoring on the web, the data source cannot be used by any worksheets for you to be able to close the data source.