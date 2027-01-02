---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93be858335691998bf25ac55df4f1842359f24180db54524d859ecd23c202961
title: Create a Data Source or Add a New Connection with Clipboard Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/clipboard_datasource.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/clipboard_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a33d6d5ddbda9ccc3df22e1671975e1acd80603702054603589189d7ac4a09e
description: Copy and paste data directly into Tableau to create a data source for quick analysis.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Create a Data Source or Add a New Connection with Clipboard Data

Sometimes you want to pull in data from an outside source for some quick analysis. Rather than create a whole data source and then connect in Tableau, you can copy and paste the data directly into your workbook. Tableau automatically creates a data source that you can begin analyzing.

When you paste data on the data source page, Tableau creates a new connection in the existing data source.

When you paste data on the sheet, Tableau creates a new data source that you can begin analyzing. When you paste the data as a data source, the data source is saved as a text file to your Tableau Repository when you save the workbook.

You can copy and paste data from a variety of office applications including Microsoft Excel and Microsoft Word. You can also copy and paste HTML tables from web pages. Tables that are copied as comma separated values or tab delimited can be pasted into Tableau.

Note: Not all applications use these formats when copying.

1. Select the data you want and copy it to the clipboard.
2. Open Tableau Desktop and do one of the following:
    
    1. On the data source page, select Data > Paste Data as Connection or Paste Data as Data Source.
        
        ![The Data dropdown menu showing the Paste Data as Connection and Paste Data as Data Source menu options.](/tableau/current/en-us/pro/desktop/en-us/Img/clipboard_datasource_datasourcepage.png)
    2. On the sheet, select Data > Paste to paste the data as a data source.
        
        ![The Data dropdown menu showing the Paste menu option.](/tableau/current/en-us/pro/desktop/en-us/Img/clipboard_datasource2.png)
3. Select File > Save to save the data source.
    
    When you save the workbook, the data source either becomes a part of the existing data source or is added to your repository, depending on which of the methods you choose. If you paste the data as a data source, the data source is saved with the workbook when you save the workbook as a packaged workbook (.twbx).
    
    ![The Clipboard Data Saved icon and dialog.](/tableau/current/en-us/pro/desktop/en-us/Img/clipboard_datasource6.png)