---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4aca71f500a057f11b1114a22f97dbdeb4945698e380be9a2726a43f50db376
title: Replace Data Sources
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30db8ddfe83d42ee2b662fdd9987d8dfdbe7a69cdaf1eff145dbcd55e47740b3
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Replace Data Sources

**Note:** Replacing a data source isn’t supported by Tableau Cloud or Tableau Server and must be done in Tableau Desktop.

Users can update a workbook or sheet with a different data source. Replacing a data source doesn’t merge or edit the data sources. It redirects fields used in the worksheet to map to corresponding fields in the new data source. Any fields that the user creates in the _original_ data source are copied over to the new data source. Fields that aren’t included in the original data source must be manually copied and pasted to the _new_ data source before replacing the old one. When you replace a data source, the folder structures aren't copied over.

The two data sources don’t have to be identical, any differences between the data sources will affect the sheets in the workbook and the fields in the view. Any fields, groups, sets and calculated fields that don’t exist in the new data source (or have a different name) are removed from the Data pane. For more information about how to replace field references to fix invalid fields, see [Edit Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/howto_connect.htm).

### Replace a Data Source

Complete the following steps to replace a data source.

1. Open a workbook that connects to the _original_ data source.
2. Select Data > New Data Source and then connect to the _new_ data source.
3. On the Data Source page, drag a table to the canvas to set up the data source (if this isn’t automatically done for you).
4. Go to the sheet tab and select Data > Replace Data Source.
    
    **Note:** You must have at least one field in the view to make the Replace Data Source option available.
    
    ![A dropdown menu of options to manage data sources.](/tableau/current/en-gb/pro/desktop/en-gb/Img/connect_basic_replace1.png)
5. In the Replace Data Source dialog box, select the Current data source and the Replacement data source.
6. (optional) Under the **Current** field, tick the box to replace the current worksheet only.
7. When finished, select OK.

All worksheets, dashboards, and stories that used the _original_ data source are updated to use the _new_ data source. You can click Undo on the toolbar to revert the change and return to the original data source.

**Note:** You can only replace one data source with another data source when both data sources are relational data sources, or when both data sources are cube (multidimensional) data sources. In Tableau, cube data sources are supported for Windows only.

### Replace the Data Source for a Single Sheet

If you wish to replace the data source for a single sheet, select the tick box for Replace current worksheet only.

![](/tableau/current/en-gb/pro/desktop/en-gb/Img/replace_datasource.png "Replace Data Source dialog with tick box selected to replace current worksheet only")

## Published Data Sources

When users publish a data source from a workbook, the current workbook in Tableau Desktop will automatically connect to the published data source and close the local data source. For more information on publishing a data source, see [Publish a Data Source](https://help.tableau.com/current/pro/desktop/en-gb/publish_datasources.htm).