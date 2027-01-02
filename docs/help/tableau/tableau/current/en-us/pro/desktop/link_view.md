---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fc72402bb246b36bc49f6d3347da48112ef1337e13c6f94de021d78b64df924
title: Link to a PNG, PDF, or CSV of a View
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1288c3336d35b6bfdb8c5438f88ab75f8f7eaa04ca0221f4fb44cd73129172a0
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Link to a PNG, PDF, or CSV of a View

**Note:** To download to these formats rather than link to them, instead see [Download Views and Workbooks](https://help.tableau.com/current/pro/desktop/en-us/export.htm) Or, if you're using Tableau Desktop, see [Export Views](https://help.tableau.com/current/pro/desktop/en-us/save_export_image.htm) and [Export Data](https://help.tableau.com/current/pro/desktop/en-us/save_export_data.htm).

If you work with a website or application that doesn't support [embedded, interactive Tableau views](https://help.tableau.com/current/pro/desktop/en-us/embed.htm), you can link to PNG or PDF versions of them.

If you're familiar with scripting, you can also use links to automatically convert multiple views into PNGs, PDFs, or even CSVs. The resulting files can be shared with people who lack Tableau Cloud or Tableau Server accounts, incorporated into presentations, or archived for future reference.

When you link to any of these formats, they always load the latest data available on the server. But be aware that CSVs of dashboards link to only one sheet—the one whose title is first in alphabetical order.

1. With the help of a Tableau content owner or site administrator, ensure that your audience has [permission to access the content](https://help.tableau.com/current/online/en-us/permissions.htm). (If you're using a script to process multiple files, only you need access.)
    - For links to PNG and PDF files, users need the Download Image/PDF permission.
    - For links to CSVs, users need the Download Summary Data permission.
2. Replace the end of a view's browser URL with the appropriate file extension.
    
    For example, change `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` to `http://<servername>/#/views/<workbook>/sheet**.png**`
3. If you want to filter a view, add a question mark after the file extension, followed by [URL parameters](https://help.tableau.com/current/pro/desktop/en-us/embed_structure.htm#Adding) that reflect the view's data structure.
    
    For example, change `http://<servername>/#/views/<workbook>/sheet.png` to `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`