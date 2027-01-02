---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ee86c649df53dfccd56b5327525fb6ed10d6a9706a35a4717c6d2da9ad1cfc7
title: PDF File
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_pdf.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_pdf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0782a413b9175274777108a5329e56dff8413175f24f3d6f628835c02afefa0c
description: Connect Tableau to .pdf file data, scan for tables, and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# PDF File

This article describes how to connect Tableau to .pdf file data and set up the data source.

**Note:**  Tableau doesn’t support right-to-left (RTL) languages. If your PDF includes RTL text, characters might display in reverse order in Tableau.

## Make the connection and scan your document for tables

1. After you open Tableau, under Connect, click PDF File.
2. Select the file you want to connect to, and then click Open.
3. In the Scan PDF File dialog box, specify the pages in the file that you want Tableau to scan for tables. You can choose to scan for tables in all pages, just a single page, or a range of pages.
    
    **Note:** The scan counts the first page of the file as page 1, similar to most PDF readers. When you scan for tables, specify the page number that the PDF reader displays and not the page number that might be used in the document itself, which may or may not start from page 1.
    
    For example, suppose you want to use "Table 1" from the image below. The PDF reader displays a number, and the .pdf file displays a different number. To correctly scan for this table, specify the page number that the PDF reader displays. In this example, you specify page 15.
    
    ![The page number that the PDF reader displays.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_reader.png)
4. On the data source page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to. The default name is automatically generated based on the file name.
    2. If your file contains one table, click the sheet tab to start your analysis. Otherwise, from the left pane drag a table onto the canvas and then click the sheet tab to start your analysis.
        
        **About the tables in the left pane**
        
        Tables that are identified in the .pdf file are given unique names and are displayed in the left pane after a scan. For example, you might see a table name like "Page 1, Table 1." The first part of the table name indicates the page in the .pdf file the table came from. The second part of the table name indicates the order the table was identified. If Tableau has identified more than one table on a page, the second part of the table name can indicate one of two things: 
        
        - Tableau has identified another unique table or sub-table on the page.
        - Tableau has interpreted the table on the page in another way. Tableau might provide multiple interpretations of a table depending on how the table is presented in your .pdf file.
        
        ![A table indicates the page in the .pdf file the table came from and the order the table was identified.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_leftpane.png)

### PDF file data source example

Here is an example of a PDF file data source: 

![Window showing details about a Population data connection that was selected for exporting to PDF.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf.png)

## Get more data

Get more data into your data source by adding more tables or connecting to data in a different database.

- **Add more data from the current file:** 
    
    - From the left pane, drag additional tables to the canvas to combine data using a join or union. For more information, see [Join Your Data](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm) or [Union Your Data](https://help.tableau.com/current/pro/desktop/en-us/union.htm).
    - If the pages that were scanned in step 3 of the procedure listed above do not produce the tables that you need in the left pane, click the drop-down arrow next to the PDF File connection, and click Rescan PDF file. This option allows you to create a new scan so that you can specify different pages in the .pdf file to scan for tables.
        
        ![A dropdown menu option to rescan PDF file.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_rescan.png)
- **Add more data from a different database:** In the left pane, click Add next to Connections. For more information, see [Join Your Data](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm).
    
    If a connector you want is not listed in the left pane, select Data > New Data Source to add a new data source. For more information, see [Blend Your Data](https://help.tableau.com/current/pro/desktop/en-us/multiple_connections.htm).

## Set table options

You can set table options. On the canvas, click the table drop-down arrow and then specify whether the data includes field names in the first row. If so, these names will become the field names in Tableau. If field names are not included, Tableau generates them automatically. You can rename the fields later.

## Use Data Interpreter to clean your data

If Tableau detects that it can help optimize your data source for analysis, it prompts you to use Data Interpreter. Data Interpreter can detect sub-tables that you can use and remove unique formatting that might cause problems later on in your analysis. For more information, see [Clean Data from Excel, CSV, PDF, and Google Sheets with Data Interpreter](https://help.tableau.com/current/pro/desktop/en-us/data_interpreter.htm).

## Union tables in your .pdf files

You can union tables in your file. For more information about union, see [Union Your Data](https://help.tableau.com/current/pro/desktop/en-us/union.htm).

When you use wildcard search to union tables, the result is scoped to the pages that were scanned in the initial file you connected to. For example, suppose you have three files: A.pdf, B.pdf, and C.pdf. The first file you connect to is A and you limit the scan for tables to page 1. When you use wildcard search to union tables from files B and C, the additional tables included in the union can only come from page 1 of B and page 1 of C.

## Tips for working with .pdf files

The following tips can help you work with your .pdf files in Tableau.

- **Use PDF File connector to identify just the tables in your .pdf file.**
    
    The primary goal of the PDF File connector is to find and identify _tables_ in your .pdf file. Therefore, it ignores any other information in the file that does not appear to be part of a table, including titles, captions, and footnotes. If related data is stored in one of these areas, such as in the table title, you can use Tableau to first export the .pdf file data into a .csv file, manually add the data that was stored in the table title, and then connect to the .csv file instead. For more information, see [Export your data to .csv file](https://help.tableau.com/current/pro/desktop/en-us/save_export_data.htm#data_csv) .
- **Use standard tables.**
    
    In general, Tableau works best with standard tables that use a tabular format.
    
    Ideally, the tables in your .pdf file have column headers on a single line and have rows values on a single line as demonstrated in the example below.
    
    ![Example of a standard table showing biking commute details for cities in the United States.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_table_standard.png)
    
    Colors and shading used in or around the tables can affect how the tables are identified.
    
    Tables that have unique formatting might require some cleanup or manual editing outside of Tableau. Unique formatting can include hierarchical headers, header names that span multiple lines, row values that span multiple lines, angle headers, and stacked tables as demonstrated in the examples shown below.
    
    <table class="table--plain">
                            <tbody>
                                <tr>
                                    <td>
                                        <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/example_pdf_table_multiplelines.png" alt="Example table with multiple lines showing details for license violations in New York City.">
                                    </td>
                                    <td>
                                        <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/example_pdf_table_angleheaders.png" alt="Example table with angled headers showing nutritional value of cake doughnut varieties.">
                                    </td>
                                    <td>
                                        <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/example_pdf_table_stacked.png" alt="Example stacked table showing information for driver licenses and car service bases in New York City.">
                                    </td>
                                </tr>
                            </tbody>
                        </table>
    
    Note: Tableau does not support connections to .pdf files generated by scanning (optical character recognition) software.
- **Validate the data.**
    
    Make sure that you validate the data in the tables that Tableau identifies in your .pdf file. You can validate the data by using either the data grid or if you used the Data Interpreter, the results workbook.
- **Avoid tables that span across pages.**
    
    If your .pdf file contains a table that spans across pages, Tableau interprets that table as multiple tables. To resolve this issue, use a union to combine the tables. For more information, see [Union Your Data](https://help.tableau.com/current/pro/desktop/en-us/union.htm).
- **Rename .pdf files whose file names contain unicode characters.**
    
    After connecting to a .pdf file that contains unicode characters in its file name, you might see the following error.
    
    ![Unicode error indicating that an error occurred while communicating with the data source and the specified page or range doesn't exist or contain tables.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_unicode_error.png)
    
    To resolve this issue, rename the file using non-unicode characters, and connect to your .pdf file again.
- **Do not use password protected .pdf files.**
    
    After connecting to and scanning a .pdf file for tables, you might see the following error.
    
    ![Unicode error indicating that an error occurred while communicating with the data source and the specified page or range doesn't exist or contain tables.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_unicode_error.png)
    
    Tableau shows this error when your .pdf file is password protected and unable to access its contents. Tableau is unable to support connections to password protected .pdf files.
- **Alias values that are interpreted differently or incorrectly.**
    
    In the data grid you might notice that some values are interpreted differently from the .pdf file. You can correct this interpretation by using aliases to rename specific values within a field.
    
    For example, suppose you see the following table after connecting to your .pdf file. Some state abbreviations are being interpreted in lowercase form, which are highlighted in blue.
    
    ![A table listing cities with some state abbreviations displayed in lowercase form, which are highlighted in blue.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_alias.png)
    
    You can resolve this issue by using aliases to change the lowercase abbreviations to uppercase abbreviations. To do this, click the drop-down arrow next to the column name and select Aliases.
- **Resolve column headers that are interpreted as table values.**
    
    In the data grid you might also notice that some column headers in your .pdf file are interpreted as table values instead. This can occur if your .pdf file contains tables with unique formatting or hierarchical headers. In this scenario, try the Data Interpreter first. If Data Interpreter doesn't resolve the issue, consider manually renaming the columns to their appropriate names and filtering header names that are being treated as values by using data source filters.
    
    For example, suppose you see the following table after connecting to your .pdf file. The table headers from the .pdf file are being interpreted as table values, which are highlighted in blue.
    
    ![An example table with table headers that are misinterpreted as table values, highlighted in blue.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_dirtyheader.png)
    
    One way you can resolve a header issue like this is to follow steps similar to the following:
    
    1. Double-click the column name, and then rename F1 to Year. Repeat this step for F2 through F4 for Coal, Gas, and Oil.
    2. Click the data type icon for the Year column and change it to a number data type. This causes the non-numerical values in this column to convert to null values.
    3. In the upper-right corner of the data source page, click Add, click the Add button, and then select the Year field.
    4. In the Filter dialog box, select both the Null and Exclude check boxes.
        
        ![Filter dialog box diplayed checked boxes for Null and Exclude.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_null_exclude.png)
        
        The rows in the Year column that contain null values are removed from the data grid, which affect the rows from the other columns in the table.
        
        ![An example table after header issues are resolved.](/tableau/current/en-us/pro/desktop/en-us/Img/example_pdf_cleanheader.png)

## About .ttde and .hhyper files

You might notice .ttde or .hhyper files when navigating your computer's directory. When you create a Tableau data source that connects to your data, Tableau creates a .ttde or .hhyper file. This file, also known as a shadow extract, is used to help improve the speed your data source loads in Tableau Desktop. Although a shadow extract contains underlying data and other information similar to the standard Tableau extract, a shadow extract is saved in a different format and can't be used to recover your data.

**Note**: .tde files are no longer supported for Tableau versions beyond 2024.2. All extracts are now in .hyper format.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.