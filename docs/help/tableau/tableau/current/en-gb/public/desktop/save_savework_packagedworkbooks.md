---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62d1881a4d42cc37f1db83480dc7573800d94b6cd112ea8f10fbe33bf8bae21e
title: Packaged Workbooks
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/save_savework_packagedworkbooks.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/save_savework_packagedworkbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ecd19a6f3a0d57aba168daffc59ec8240394e1add8abf83c3f616a6c0a649f8
description: Create or unpackage packaged workbooks (.twbx) in Tableau Desktop.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Packaged Workbooks

Workbooks often reference external resources. For example, workbooks might reference background images or local file data sources such as Excel files, Access files, and Tableau extract files (.hyper).

When you save a workbook, links to these resources are also saved. The next time you open the workbook, the views are automatically updated with any changes that may have occurred to the data and images. In most cases, you will want to save the workbook in this way. But if you plan to share the workbook with someone who does not have access to the referenced resources or to Tableau Server, you might want to save a packaged workbook instead.

Packaged workbooks contain the workbook along with a copy of any local file data sources and background images. The workbook is no longer linked to the original data sources and images. These workbooks are saved with a .twbx file extension. Other users can open the packaged workbook using Tableau Desktop or Tableau Reader.

**Note:** The content of the .twbx file is stored in plain text. All data, including filter values that may give semantic clues to the data, will be readable by anyone who opens the file.

## Create a .twbx with file-based data sources

1. Select File > Save As.
2. Specify a file name for the packaged workbook in the Save As dialog box.
3. Select Tableau Packaged Workbooks on the Save as type drop-down list.
    
    ![Save file as a Tableau Packaged Workbook.](/tableau/current/en-gb/public/desktop/en-gb/Img/save_packaged3.png)
4. Click Save.

The default location is the Workbooks folder of the Tableau repository. However, you can save packaged workbooks to any directory you choose.

The following files are included in packaged workbooks:

- Background images
- Custom geocoding
- Custom shapes
- Local cube files
- Microsoft Access files
- Microsoft Excel files
- Tableau extract files (.hyper)
- Text files (.csv, .txt, etc.)

If you are sharing packaged workbooks that contain Microsoft Excel or Access 2007 data sources, the people opening the workbook must either have Microsoft Excel and Access 2007 or the Office 2007 Data Connectivity Components installed on their computers. The data connectivity components are available on the Tableau [Tableau Drivers](http://www.tableau.com/en-gb/drivers) page.

## Create a .twbx with non-file-based data sources

If the workbook contains connections to enterprise data sources or other non-file-based data sources, such as Microsoft SQL, Oracle, or MySQL, the data must be extracted from the data sources for it to be included in a packaged workbook (.twbx).

1. In the workbook, right-click the data source in the Data pane and choose Extract Data.
    
    ![Menu with option to extract data.](/tableau/current/en-gb/public/desktop/en-gb/Img/SendingPackagedWorkbook_ExtractData.png)
2. In the Extract Data dialog box, click the Extract button to extract all data from the data source.
    
    ![Extract Data dialog with options to specify data storage and extraction settings.](/tableau/current/en-gb/public/desktop/en-gb/Img/extract1.png)
    
    After the extract completes, the data source icon changes to indicate that an extract is active for that data source. Instead of a single cylinder, there are two cylinders connected by an arrow.
    
    ![Extract refresh icon on a data pane.](/tableau/current/en-gb/public/desktop/en-gb/Img/SendingPackagedWorkbook_ExtractIcon.png)
3. **Optional:** Repeat the above steps for each data source in the workbook.
4. Select File > Save As.
5. From the Save as type drop-down menu, select Tableau Packaged Workbook (\*.twbx).
    
    ![Save file as a Tableau Packaged Workbook.](/tableau/current/en-gb/public/desktop/en-gb/Img/save_packaged3.png)
    
    After the extracts have been created for all non-file-based data sources and the packaged workbook has been saved, you can send your workbook.

## Create a .twbx with Tableau Server data sources

If the workbook contains connections to a published Tableau Server data source, you must download a local copy of the Tableau Server data source, take an extract of it, and then replace the connection to the local copy for it to be included in a packaged workbook (.twbx).

1. In the workbook, right-click the published data source in the Data pane, and then select Create Local Copy.
    
    ![A menu with the option "Create Local Copy" selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/SendingPackagedWorkbook_localcopy.png)
    
    A copy of the published data source is added to the Data pane.
2. Right-click the local copy, and select Extract Data.  
    **Note:** If the local copy is a published extract you can skip this step.
    
    ![Menu with option to extract data.](/tableau/current/en-gb/public/desktop/en-gb/Img/SendingPackagedWorkbook_ExtractData.png)
3. In the Extract Data dialog box, click the Extract button to extract all data from the data source. Creating an extract of the data source allows the person you are sharing the workbook with to have access to a copy of the data source.
    
    ![Extract Data dialog with options to specify data storage and extraction settings.](/tableau/current/en-gb/public/desktop/en-gb/Img/extract1.png)
4. In the Data pane, right-click the published data source, and then select Replace Data Source.
    
    ![A dropdown menu with the cursor poised over "Replace Data Source...".](/tableau/current/en-gb/public/desktop/en-gb/Img/SendingPackagedWorkbook_replacedatasource.png)
5. Verify that the published data source will be replaced by the local data source, and then click OK.
    
    ![A system dialog box for replacing a data source.](/tableau/current/en-gb/public/desktop/en-gb/Img/SendingPackagedWorkbook_replacedialogbox.png)
6. Right-click the published data source, and then click Close.
7. Select File > Save As.
8. From the Save as type drop-down menu, select Tableau Packaged Workbook (\*.twbx).
    
    ![Option to save workbook as a Tableau Packaged Workbook.](/tableau/current/en-gb/public/desktop/en-gb/Img/SendingPackagedWorkbook_Twbx1.png)
    
    After the local copy and extract of the local copy is created and the packaged workbook saved, you can send your workbook.

## Unpackage a .twbx

Packaged workbooks can be unpackaged.

On a Windows or macOS computer, rename the file with a .zip extension (for example, from myfile.twbx to myfile.zip) and then double-click it.

When you unpackage a workbook, you get a regular workbook file (.twb), along with a folder that contains the data sources and images that were packaged with the workbook.