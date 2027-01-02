---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6fd620b87a30abaa79da00842c1f18fa787cd00d349dc18a06ebe7d6851a83b
title: Download Views and Workbooks
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66dcf6efac454409cec7703b409e7bed3762c3c4e3f2b5d8c7325512a3904281
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Download Views and Workbooks

**Note:** To link to views in other formats rather than download them, instead see [Link to a PNG, PDF, or CSV of a View](https://help.tableau.com/current/pro/desktop/en-us/link_view.htm). Or, if you're using Tableau Desktop, see [Export Views](https://help.tableau.com/current/pro/desktop/en-us/save_export_image.htm) and [Export Data](https://help.tableau.com/current/pro/desktop/en-us/save_export_data.htm).

1. At the top of a view in Tableau Cloud or Tableau Server, click Download. Or, click the download button ![Download icon, depicted by a rectangle with a downward facing arrow.](/tableau/current/en-us/pro/desktop/en-us/Img/download_icon.png) wherever it appears on the page.
    
    ![Download icon with option to choose a format to download.](/tableau/current/en-us/pro/desktop/en-us/Img/export1_92.png)
2. Select a download format:
    
    **Note:** The download formats available to you depend on permissions granted by Tableau content owners and site administrators.
    
    ![Download context menu with option to download image highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/export_pp_online2.png)
    
    - **Image**: Downloads an image of the view in .png format. Any filters, parameters, or selections currently applied in Tableau are reflected in the downloaded image. For views that include extensions or Pulse objects, please see [Exporting views with extensions and Pulse objects](#Exportin).
    - Vector Image: Downloads an image of the view in .svg format. Any filters, parameters, or selections currently applied in Tableau are reflected in the downloaded image. Vector images scale to any size without losing quality.
    - **Data**: Opens a new tab in the browser window and displays the view's data in summary and detail. You can then download the data as a comma-separated value (.csv) file.
        
        When downloading from a dashboard, first click the specific sheet with data you want.
    - **Crosstab**: Opens a dialog window to select download options. If viewing a dashboard, select a sheet from the dashboard to download. Under Select Format, select .csv or Microsoft Excel .xlsx.
        
        For dashboards, all sheets will be listed, including hidden sheets.
        
        Any filters, parameters, or selections currently applied in Tableau are reflected in the downloaded crosstab.
    - **PDF**: Opens a dialog window to select download options. Under **Include**, select the the part of the workbook you want to download. Select this view, specific sheets from a workbook or dashboard, or select all. Select Scaling to control the image's appearance on the PDF. Select Paper Size and Orientation.
        
        If you're downloading a dashboard to PDF format, web page objects aren't included.
    - **PowerPoint**: Downloads selected sheets as images on individual slides in a PowerPoint presentation. For untabbed views, you can select only currently visible content. However, hidden sheets visible in a dashboard can be selected if you choose Specific sheets from this workbook. If you select a story sheet, all story points export as separate slides.
        
        Any filters, parameters, or selections currently applied in Tableau are reflected in the exported presentation. The generated PowerPoint file includes a title slide with the name of your workbook and the date the file was generated. The title is a hyperlink that opens the workbook in Tableau Cloud or Tableau Server.
    - **Tableau Workbook**: Downloads a workbook you can open with Tableau Desktop. (As an alternative, you can select Server > Open Workbook in Tableau Desktop.)
        
        You have the option of downloading the workbook to different versions of Tableau or keeping the workbook in its current version. For example, if the workbook needs to be opened in Tableau Desktop 2022.2, select Tableau 2022.2. For information about version compatibility, see [Make Workbooks Compatible with Older Versions](https://help.tableau.com/current/pro/desktop/en-us/publish_version_compatibility.htm).
        
        When downloading workbooks and views, the content of the .twb or .twbx file is stored in plain text. All data, including filter values that may give semantic clues to the data, will be readable by anyone who opens the file.

## Exporting views with extensions and Pulse objects

Starting in Tableau version 2026.1, image exports in Tableau Cloud support Viz Extensions, Dashboard Extensions, and Pulse dashboard objects for image downloads, subscriptions, and REST API exports. PDF and PowerPoint exports do not support these objects and may appear blank.

### What gets exported

- **Tableau Cloud:** Only Tableau Trusted Extensions and Pulse objects are included in exports. Network-Enabled Extensions aren't rendered.
- **Tableau Server:** Exports include content accessible via the Web Content Snapshot Service under your organization's network policies, including Network-Enabled Extensions, web page objects and web image objects. Pulse objects aren't supported.
- Tableau Desktop: Image exports support Dashboard Extensions, but not Viz Extensions.

### Render state and authoring

- Exports reflect the published state or a saved custom view. Manual selections or temporary highlights aren't retained.
- In Web Authoring, you must save the workbook before these objects appear in a download.

### Improved image exports for Tableau Server

Starting in Tableau version 2026.3.1, Tableau Server includes the Web Content Snapshot Service for image exports of views containing web-rendered content on both Windows and Linux.

- **How it works:** When a view contains web-rendered content that legacy export can't capture, the service loads the view with a server client and generates a snapshot image (PNG).
- **Network boundaries:** In Tableau Server, the service follows your organization's network policies and firewall settings.
- **TSM controls:** One instance runs by default. You can scale across multiple nodes or disable the service to only use legacy exports.

**Note:** Downloading extremely large amounts of data can affect server performance and might not complete successfully. Verify the output when running bulk export jobs or generating exports from complex views.