---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc2da43d76fa9ee8de1f6811537106c583cf503fd836c429ab6071af403f7c1f
title: Copy Sheets and Data Sources Between Workbooks
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/copy_b_wkbks.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/copy_b_wkbks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd97986a056483b59713d35c1ce147330732a2442771374e3f3e9aa0b46eb061
description: Copy and paste or import sheets and data sources between workbooks in Tableau.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Copying Information Between Workbooks

Individual sheets, dashboards and stories can be copied and pasted between workbooks in Tableau Desktop(although not in web authoring). This feature allows you to easily copy an analysis or port a data source into another workbook. It is also possible to import an entire workbook into your current workbook.

## What gets copied or saved with selected sheets

When you copy, save or export selected sheets, the data source or sources that are used on that sheet are also copied. This includes any calculations, parameters, sets, etc. Custom shapes and colours are also included. If the sheet being copied is a dashboard or story, all of the sheets that are used on that dashboard are also copied, whether they are hidden or not.

Custom colours and shapes will be available in the copied or imported sheet but will not be added to your Tableau Repository. If you would like these to persist for other workbooks, refer to [Create Custom Colour Palettes](https://help.tableau.com/current/pro/desktop/en-gb/formatting_create_custom_colors.htm) and [Use custom shapes](https://help.tableau.com/current/pro/desktop/en-gb/viewparts_marks_markproperties.htm#use-custom-shapes).

If you are trying to copy formatting between sheets, see [Copy and paste worksheet formatting](https://help.tableau.com/current/pro/desktop/en-gb/formatting_worksheet.htm#copy-and-paste-worksheet-formatting).

## How Tableau handles duplicate items

When you paste or import sheets from a different workbook, some items might already exist in the destination workbook, or some items might have the same name in both places. If Tableau encounters an exact duplicate item in the Data pane, such as a calculation, it does not paste or import that item into the destination workbook. However, if an item in the Data pane has the same name but is defined differently, Tableau imports and renames it.

Tableau also pastes or imports sheets and data sources with duplicate names – whether only the name is identical, or their names and contents are identical – and it renames the newer copy.

## Copy and paste sheets between workbooks

Copying and pasting sheets is a quick way to combine information from different workbooks or create a new workbook. It is also useful workaround to [replace a data source](https://help.tableau.com/current/pro/desktop/en-gb/connect_basic_replace.htm) for a single sheet rather than all sheets that use the data source. You can copy one or more sheets from the tabbed sheet view, filmstrip view or sheet sorter view. Use Shift + click or Ctrl + click to select multiple sheets.

To copy and paste a worksheet using the filmstrip view, do the following:

1. Open a workbook and click the Filmstrip button in the status bar.
    
    ![The Filmstrip icon in the status bar.](/tableau/current/en-gb/pro/desktop/en-gb/Img/copy_b_wkbks_paste2_10.0.png)
2. Select the thumbnails of the sheets you want to copy, then right-click (Control-click on Mac) and select Copy.
    
    ![The context menu for a sheet thumbnail displays the Copy option.](/tableau/current/en-gb/pro/desktop/en-gb/Img/copy_b_wkbks_paste1_10.0.png)
    
    Tableau copies the information in the file format (.twb or .twbx) of the workbook.
3. Open the destination workbook, or create a new workbook. Right-click (Control-click on Mac) on the tab for any sheet, and select Paste.
    
    Pasted sheets are placed after existing worksheets, dashboards, and stories.  
      
    
    **Note:** The Paste option is not available when the active sheet is a story.
4. Save the changes.

## Export and import sheets between workbooks

If you want to extract a subset of information from a larger workbook to maintain as a standalone file, you can export or save selected sheets to a new workbook. You can then import that workbook into an existing one to incorporate its sheets and other objects into the existing workbook.

**Note:** These steps describe how to share your work among Tableau workbooks. You can also export views to use outside of Tableau. For information, see [Export Views from Tableau Desktop to Another Application](https://help.tableau.com/current/pro/desktop/en-gb/save_export_image.htm).

1. Open the workbook that contains the sheets you want to export to a new file.
2. Using the tabbed worksheet, filmstrip view, or sheet sorter view, right-click (Control-click on Mac) the sheet tab or thumbnail view, and then select Export to export a single sheet. Use Shift + click or Ctrl + click to select multiple sheets.
3. In the Save As dialog box, specify the file format you want to save (.twb or .twbx), select the location for the new workbook file, give it a name, and then click Save.

![The context menu for a worksheet displays the Export option.](/tableau/current/en-gb/pro/desktop/en-gb/Img/copy_b_wkbks_export1_10.0.png)

## Import an entire Tableau workbook

After you save or export selected sheets to a new workbook (.twb) file, you can import the information into another workbook.

1. With the existing workbook open, select File > Import Workbook.
2. Select the workbook that contains the sheets you saved from another workbook, and click Open.

The following image shows the result of importing a workbook that contains a sheet with the same name as a sheet in the existing workbook. Tableau adds a number after the name of the imported sheet.

![A sheet name with a number after the name indicates that a workbook was imported that included a sheet with the same name as a sheet in the existing workbook.](/tableau/current/en-gb/pro/desktop/en-gb/Img/copy_b_wkbks_import1_10.0.png)