---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c95bcf21b8c8b05cf1f4bd937a638500b69893c5155574e3a8f3cff376da8e54
title: Union Your Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/union.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/union.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7828aa8929f90eab4ea9b0e7e76dd4574b60244c5a181d3de28bb63ebaf5183d
description: Union tables to append rows from one table to another in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Union Your Data

You can union your data to combine two or more tables by appending values (rows) from one table to another. To union your data in Tableau data source, the tables must come from the same connection.

## Supported connectors

If your data source supports union, the New Union option displays in the left pane of the data source page after you connect to your data. Supported connectors may vary between Tableau Desktop and Tableau Server and Tableau Cloud.

![The Connections pane with the New Union icon highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/union_new_union.png)

For best results, the tables that you combine using a union must have the same structure. That is, each table must have the same number of fields, and related fields must have matching field names and data types.

For example, suppose you have the following customer purchase information stored in three tables, separated by month. The table names are "May2016," "June2016," and "July2016."

<table>
                    <tbody>
                        <tr>
                            <td>
                                <p><b>May2016</b>
                                </p>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Day</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Customer</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Purchases</th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Type</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">4</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Lane</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">5</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Credit</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">10</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Chris</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">6</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Credit</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">28</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">Juan</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">1</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #ffdab9;">Credit</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td>
                                <p><b>June2016</b>
                                </p>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Day</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Customer </th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Purchases</th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Type</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Lisa</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">3</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Credit</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">28</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Isaac</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">4</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Cash</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">28</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">Sam</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">2</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b0e0e6;">Credit</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td>
                                <p><b>July2016</b>
                                </p>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Day</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Customer</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Purchases</th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Type</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Mario</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Credit</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">15</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Wei</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">1</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Cash</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">21</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">Jim</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">7</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #dcdcdc;">Cash</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>

A union of these tables creates the following single table that contains all rows from all tables.

**Union**

| Day | Customer | Purchases | Type |
| --- | --- | --- | --- |
| 4 | Lane | 5 | Credit |
| 10 | Chris | 6 | Credit |
| 28 | Juan | 1 | Credit |
| 1 | Lisa | 3 | Credit |
| 28 | Isaac | 4 | Cash |
| 28 | Sam | 2 | Credit |
| 2 | Mario | 2 | Credit |
| 15 | Wei | 1 | Cash |
| 21 | Jim | 7 | Cash |

## Union tables manually

Use this method to manually union distinct tables. This method allows you to drag individual tables from the left pane of the Data Source page and into the Union dialog box.

### To union tables manually

1. On the data source page, double-click New Union to set up the union.
    
    ![Under a list of sheets, the New Union icon (a table with a gear) is highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/union_union_new.png)
2. Drag a table from the left pane to the Union dialog box.
    
    ![A cursor dragging a table onto the Connection pane in the Union dialog.](/tableau/current/en-us/public/desktop/en-us/Img/union_union_firsttable.png)
3. Select another table from the left pane and drag it directly below the first table.
    
    ![A cursor drags a second a table onto the Connection pane in the Union dialog.](/tableau/current/en-us/public/desktop/en-us/Img/union_union_multipletables.png)
    
    **Tip:** To add multiple tables to a union at the same time, press **Shift** or **Ctrl** (**Shift** or **Command** on a Mac), select the tables you want to union in the left pane, and then drag them directly below the first table.
4. Click Apply or OK to union.

## Union tables using wildcard search (Tableau Desktop)

Use this method to set up search criteria to automatically include tables in your union. Use the wildcard character, which is an asterisk (\*), to match a sequence or pattern of characters in the Excel workbook and worksheet names, Google Sheets workbook and worksheet names, text file names, JSON file names, .pdf file names, and database table names.

When working with Excel, text file data, JSON file, .pdf file data, you can also use this method to union files across folders, and worksheets across workbooks. Search is scoped to the selected connection. The connection and the tables available in a connection are shown on the left pane of the Data source page.

### To union tables using wildcard search

1. On the data source page, double-click New Union to set up the union.
    
    ![Under a list of sheets, the New Union icon (a table with a gear) is highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/union_union_new.png)
2. Click Wildcard (automatic) in the Union dialog box.
    
    ![The Union dialog with Wildcard (automatic) highlighted. ](/tableau/current/en-us/public/desktop/en-us/Img/union_pattern_new.png)
3. Enter the search criteria that you want Tableau to use to find tables to include in the union.
    
    ![The Union dialog configured to Include sheets with wildcard matches for 2016.](/tableau/current/en-us/public/desktop/en-us/Img/union_pattern_pattern.png)
    
    For example, you can enter **\*2016** in the Include text box to union tables in Excel worksheets that end with "2016" in their names. Search criteria like this will result in the union of May2016, June2016, and July2016 tables (Excel worksheets), from the selected connection. In this case, the connection is called Sales, and the connection made to the Excel workbook containing the worksheets you wanted was in the quarter\_3 folder in the sales directory (e.g., Z:\\sales\\quarter\_3).
4. Click Apply or OK to union.

### Expand search to find more Excel, text, JSON, .pdf data

The tables initially available to union are scoped to the connection you've selected. If you want to union more tables that are located outside of the current folder (for Excel, text, JSON, .pdf files) or in a different workbook (for Excel worksheets), select one or both check boxes in the Union dialog box to expand your search.

For example, suppose you want to union all Excel worksheets that end with "2016" in its name outside of the current folder. The initial connection is made to an Excel workbook located in the same directory in the above example, Z:\\sales\\quarter\_3.

![The Union dialog showing configuration options for Wildcard matches.](/tableau/current/en-us/public/desktop/en-us/Img/union_pattern_pattern_expand.png)

- **Include:** If you enter **\*2016** in the Include text box and leave the remaining search criteria of the dialog as is, Tableau looks for all Excel worksheets that end with "2016" in its name inside the current folder.
    
    In the diagram below, the yellow highlighted item represents the current location, that is, the Excel workbook that you created a connection to in the "quarter\_3". The green box represents the tables belonging to workbooks and sheets that are unioned as result of this search criteria.
    
    ![A visual of a file structure. Two files are highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/union_pattern_default.png)
- **Include + Expand search to subfolders:** If you enter **\*2016** in the Include text box and select the Expand search to subfolders check box, Tableau does the following:
    
    - Looks for all Excel worksheets that end with "2016" in their names inside the current folder.
    - Looks for additional Excel worksheets that end with "2016" in their names that are located in Excel workbooks in subfolders of the "quarter\_3" folder.
    
    In the diagram below, the yellow highlighted item represents the current location, that is, the Excel workbook that you created a connection to in the "quarter\_3" folder. The green box represents the tables belonging to workbooks and worksheets that are unioned as a result of this search criteria.
    
    ![A visual of a file structure. All files under Quarter 3 are highlighted. ](/tableau/current/en-us/public/desktop/en-us/Img/union_pattern_subfolders.png)
- **Include + Expand search to parent folder:** If you enter **\*2016** in the Include text box and select the Expand search to parent folder check box, Tableau does the following:
    
    - Looks for all Excel worksheets that end with "2016" in their names inside the current folder, "quarter\_3."
    - Looks for additional Excel worksheets that end with "2016" in their names that are located in parallel folders of the "quarter\_3" folder. In this example, "quarter\_4" is the parallel folder.
    
    In the diagram below, the yellow highlighted item represents current location, that is, the Excel workbook that you created a connection to in the "quarter\_3" folder. The green boxes represent the tables belonging to the workbook and worksheets that are unioned as a result of this search criteria.
    
    ![A visual of a file structure. Two files are highlighted Quarter 3 and one file is selected under Quarter 4.](/tableau/current/en-us/public/desktop/en-us/Img/union_pattern_parent.png)

- **Include + Expand search to subfolders + Expand search to parent folder:** If you enter **\*2016** in the Include text box and select both the Expand search to subfolders and Expand search to parent folder check boxes, Tableau does the following:
    
    - Looks for all Excel worksheets that end with "2016" in their namesinside the current folder, "quarter\_3."
    - Looks for additional Excel workbooks that are located in the subfolders of the current folder, "quarter\_3."
    
    - Looks for additional Excel workbooks that are located in parallel folders and subfolders of the "quarter\_3" folder. In this example, "quarter\_4" is the parallel folder.
    
    In the diagram below, the yellow highlighted item represents the current location, that is, the Excel workbook that you created a connection to. The green box represents the tables belonging to the workbook and worksheets that are unioned as a result of this search criteria.
    
    ![A visual of a file structure. All files under Quarter 3 and Quarter 4 are highlighted. ](/tableau/current/en-us/public/desktop/en-us/Img/union_pattern_subfolders_parent.png)

**Note:** When working with Excel data, wildcard search includes named ranges but excludes tables found by Data Interpreter.

## Rename, modify, or remove unions

Perform basic union tasks directly in the canvas of the Data Source page.

To rename a union

1. Double-click the logical table that contains unioned physical tables.
2. Double-click the union table on the physical layer canvas.
3. Enter a new name for the union.
    
    ![A cursor has highlighted the table name, so it can be renamed.](/tableau/current/en-us/public/desktop/en-us/Img/union_union_rename.png)

To add or remove tables in the union

1. Double-click the logical table that contains unioned physical tables.
2. Click the union drop-down arrow and then select **Edit Union**.
3. You can drag additional tables that you want to union from the left pane, or hover over a table until the remove icon displays and then click the icon to remove the table.
    
    ![A list of tables in a union is listed. Next to May2016, the cursor points to the Remove icon.](/tableau/current/en-us/public/desktop/en-us/Img/union_union_customize.png)
4. Click Apply or OK to complete the task.

To remove a union

- Double-click the logical table that contains unioned physical tables, and then click the union drop-down arrow and select **Remove**.
    
    ![The drop-down menu next to Purchases shows a list of options. “Remove” is highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/union_union_remove.png)

## Matching field names or field ordering

Tables in a union are combined by matching field names. When working with Excel, Google Sheets, text file, JSON file or .pdf file data, if there are no matching field names (or your tables do not contain column headers), you can tell Tableau to combine tables based on the order of the fields in the underlying data by creating the union and then selecting **Generate field names automatically** option from the union drop-down menu.

![The drop-down menu next to Purchases shows a list of options. “Generate field names automatically” is highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/union_union_generatefieldnames.png)

## Metadata about unions

After you create a union, additional fields about the union are generated and added to the grid. The new fields provide information about where the original values in the union come from, including the sheet and table names. These fields are useful when unique information that is critical to your analysis is embedded in the sheet or table name.

For example, the tables used in the example above have unique month and year information stored in the table name instead of in the data itself. In this case, you can use the Table Name field that is generated by the union to access this information and use it in your analysis.

![A table with a close-up view of the Sheet and Table Name columns.](/tableau/current/en-us/public/desktop/en-us/Img/union_metadata.png)

If a named range is used in a union, null values display under the **Sheet** field.

**Note:** You can use the fields generated by a union, such as **Sheet**or **Table Name**, as join keys. You can use a unioned table in a join with another table or unioned table.

## Merge mismatched fields in the union

When field names in the union do not match, fields in the union contain null values. You can merge the non-matching fields into a single field using the merge option to remove the null values. When you use the merge option, the original fields are replaced by a new field that displays the first non-null value for each row in the non-matching fields.

You can also create your own calculation or, if possible, modify the underlying data to combine the non-matching fields.

For example, suppose a fourth table, "August2016", is added to the underlying data. Instead of the standard "Customer" field name, it contains an abbreviated version called "Cust."

<table>
                    <tbody>
                        <tr>
                            <td><b>August2016</b>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Day</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cust.</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Purchases</th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Type</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Maria</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Credit</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kathy</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Credit</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vijay</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Cash</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>

A union of these tables creates a single table that contains all rows from tables, with several null values. You can use the merge option to combine the related customer fields into a single field.

<table>
                    <tbody>
                        <tr>
                            <td>
                                <p><b>Union</b> (with null values)</p>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Day</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #b4c8b3;">Customer</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Purchases</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Type</th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Cust.</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lane</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null
                                    </td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chris</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null
                                    </td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juan</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null
                                    </td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lisa</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null
                                    </td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Isaac</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null
                                    </td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sam</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null
                                    </td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mario</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null
                                    </td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wei</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null
                                    </td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jim</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null
                                    </td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Maria</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kathy</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b4c8b3;">null</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cash</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vijay</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/union_arrow.png" alt="A thick arrow pointing right.">
                                </p>
                            </td>
                            <td>
                                <p><b>Union</b> (with columns that have been merged)</p>
                                <table class="table--plain">
                                    <thead>
                                        <tr class="TableStyle-Basic-Border-Head-Header1">
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Day</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Purchases</th>
                                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Type
                                    </th>
                                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Customer, Cust.</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lane</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Chris</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Juan</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lisa</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Isaac</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Sam</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Mario</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Wei</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Jim</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Maria</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td>
                                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credit</td>
                                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Kathy</td>
                                        </tr>
                                        <tr class="TableStyle-Basic-Border-Body-Body1">
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td>
                                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cash</td>
                                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b4c8b3;">Vijay</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>

After you merge fields, you can use the field generated from the merge in a pivot or split, or use the field as a join key. You can also change the data type of the field generated from a merge.

To merge mismatched fields

1. Select two or more columns in the grid.
2. Click the column drop-down arrow, and then select **Merge mismatched fields**.

To remove a merge

- Click the column drop-down arrow of the merged field and select **Remove merge**.

## At a glance: Working with unions

### Tableau Desktop and web authoring (Tableau Cloud and Tableau Server)

- A unioned table can be used in a join.
- A unioned table can be used in a join with another unioned table.
- The fields generated by a union, Sheet and Table name, can be used as the join key.
- If a named range is used in union, null values display under the Sheet field.
- The field generated from a merge can be used in a pivot.
- The field generated from a merge can be used as a join key.
- The data type of the field generated from a merge can be changed.
- Union tables from within the same connection. That is, you cannot union tables from different databases.

### Tableau Desktop only

- When working with Excel data, wildcard search includes named ranges but excludes tables found by Data Interpreter.
- The field generated from a merge can be used in a pivot or split.
- To union a JSON file, it must have a .json, .txt, or .log extension. For more information about working with JSON data, see [JSON File](https://help.tableau.com/current/public/desktop/en-us/examples_json.htm).
- When using wildcard search to union tables in a .pdf file, the result of the union is scoped to the pages that were scanned in the initial .pdf file you connected to. For more information about working with data in .pdf files, see [PDF File](https://help.tableau.com/current/public/desktop/en-us/examples_pdf.htm).
- Stored procedures cannot be unioned.
- When working with database data, you can convert your union into custom SQL.