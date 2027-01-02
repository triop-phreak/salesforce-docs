---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b247462ac741225b1d12fc048415de124d60bef779483c07c806405741c693d
title: Link to a PNG, PDF or CSV of a View
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2aff762674d131ea6a2f1544b6d2bfff6c203eab91f3b53432553728c893b1ae
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Link to a PNG, PDF or CSV of a View

**Note:** To download to these formats rather than link to them, instead see [Download Views and Workbooks](https://help.tableau.com/v0.0/pro/desktop/en-gb/export.htm) Or, if you're using Tableau Desktop, see [Export Views](https://help.tableau.com/v0.0/pro/desktop/en-gb/save_export_image.htm) and [Export Data](https://help.tableau.com/v0.0/pro/desktop/en-gb/save_export_data.htm).

If you work with a website or application that doesn't support [embedded, interactive Tableau views](https://help.tableau.com/v0.0/pro/desktop/en-gb/embed.htm), you can link to PNG or PDF versions of them.

If you're familiar with scripting, you can also use links to automatically convert multiple views into PNGs, PDFs or even CSVs. The resulting files can be shared with people who lack Tableau Cloud or Tableau Server accounts, incorporated into presentations or archived for future reference.

When you link to any of these formats, they always load the latest data available on the server. But be aware that CSVs of dashboards link to only one sheet – the one whose title is first in alphabetical order.

1. With the help of a Tableau content owner or site administrator, ensure that your audience has [permission to access the content](https://help.tableau.com/current/online/en-gb/permissions.htm). (If you're using a script to process multiple files, only you need access.)
    - For links to PNG and PDF files, users need the Download Image/PDF permission.
    - For links to CSVs, users need the Download Summary Data permission.
2. Replace the end of a view's browser URL with the appropriate file extension.
    
    For example, change `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` to `http://<servername>/#/views/<workbook>/sheet**.png**`
3. If you want to filter a view, add a question mark after the file extension, followed by [URL parameters](https://help.tableau.com/v0.0/pro/desktop/en-gb/embed_structure.htm#Adding) that reflect the view's data structure.
    
    For example, change `http://<servername>/#/views/<workbook>/sheet.png` to `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`