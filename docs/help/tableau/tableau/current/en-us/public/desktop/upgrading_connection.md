---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f5cf7d89c0fff90af58f0d292ea4136a9a328108e4c2ac9dd111779d9ed0ec9
title: Upgrade Data Sources
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/upgrading_connection.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/upgrading_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bcf1deed30c5c1fce9c2c7a80e2275e38879599d91ca87992878a550159ab5c
description: Upgrade Excel and text file data sources in Tableau Desktop.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Upgrade Data Sources

If you have workbooks that were created before Tableau Desktop 8.2 that use Microsoft Excel or text file data sources, or you are using the Excel or text file legacy connection option, you have the option to upgrade the data sources in your workbook. By upgrading your Excel and text file data sources you can take advantage of 1.) better data interpretation, and 2.) compatibility on the Mac. If you are considering upgrading an existing workbook to use the new connection, review the tables below to compare how your data is processed and displayed between the legacy and default connection types.

If there are certain capabilities of the Jet driver that your data relies on, you might need to use the legacy connection to get the expected results. Workbooks that were created before Tableau Desktop 8.2 that use Excel and text file data sources automatically use the legacy connection. To create a new workbook that uses the legacy connection, in Tableau Desktop, navigate to your Excel or text file data, click the drop-down arrow on **Open**, and then select **Open with Legacy Connection**.

**NOTE:** Beginning with Tableau 2020.2, legacy Excel and Text connections are no longer supported. See the [Legacy Connection Alternatives](https://community.tableau.com/s/question/0D54T00000CWdGaSAL/legacy-connection-alternatives) document in Tableau Community for alternatives to using the legacy connection.

## File formats and attributes

The following tables show some examples of the types of Excel and text files, and tables that you can connect to in Tableau when using the legacy and default connections types.

### Excel

  
| Your Data | Legacy Connection | Default Connection |
| --- | --- | --- |
| .xlsb file format | Allows connections to Excel data in .xlsb file format. | Does not allow connections to Excel data in .xlsb format. Connections to Excel data in .xls or .xlsx file formats can be used instead. |
| Excel built-in named ranges | Allows connections to built-in named ranges. | Built-in named ranges are hidden. |
| Hidden sheet | Allows connections to a table in a hidden sheet. | Hides a table in a hidden sheet. |
| Very hidden sheet | Allows connections to a table in a very hidden sheet. | Hides a table in a very hidden sheet. |
| Table that contain charts | Allows connections to tables that contain Excel charts. However, the table does not contain any values. | Hides tables that contain Excel charts. |
| Empty table | Allows connections to an empty table. | Hides an empty table. |
| Table headers | Treats the first row of a table as a header. | Automatically detects whether the first row of a table is a header. |
| Table width | Limits the table width to 255 columns. | No table width constraints. |
| Empty columns and rows | Empty columns and rows are visible. | Empty columns and rows are hidden because they do not contain any values. |

### Text

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Your Data</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Legacy Connection</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Default Connection</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">File name length	</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	Does not allow connections to a file whose file name is more than 64 characters long. </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">No length constraints for file names. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Multiple period in the file name	</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	Does not allow connections to a file whose file name contains multiple periods.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">No period constraints for file names.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Number of columns in the file 	</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Uses the number of fields present in the first row to determine the number of columns in the file.	</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Scans the entire file and uses the most common number of fields in a row to determine the number of columns in the file.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Headers rows	</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>	Does not automatically detect whether the first row in the file is a header.</p>
                                <p> 

<b>Note:</b> You can manually specify that the first row in the file is a header.	</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Automatically detects whether the first row in the file is a header.</p>
                                <p> 

<b>Note:</b> You can manually override the detection.
</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Empty columns</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">	Empty columns are visible. </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> 	Empty columns are hidden because they do not contain any values. </td>
                        </tr>
                    </tbody>
                </table>

## Characters and formatting

The following tables show some examples of how your Excel and text file data might be displayed in Tableau when using the legacy and default connection types.

### Excel

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Your Data</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Legacy Connection</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Default Connection</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Number of characters in the field name</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Field names are truncated to 64 characters. 	</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> 	No constraint on the number of characters in a field name. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Special characters in field names 	</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"> 	Special characters are not allowed in field names. 

For example, special characters like quotation marks and periods are converted to number signs. Brackets are converted to parentheses. </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Special characters are allowed in field names.
</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Leading and trailing spaces in field names</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Leading and trailing spaces in field names are allowed.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> 
	Leading and trailing spaces in field names are automatically removed from column names.
</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Duplicate field names	</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>For duplicate field names, an index number is appended onto the field name. 

</p>
                                <p>For example, Test Scores1.	</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>For duplicate field names, a space and an index number are appended to the field name. 

</p>
                                <p>For example, Test Scores 1.
</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Excel cell formatting	
</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Supports cell formatting configured using the Format Cells option in Excel. 
	</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> 
	Does not support cell formatting configured using the Format Cells option in Excel. 
</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Precision with currency values</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Fields that contain currency values are represented with a maximum precision of four digits</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Full precision of currency values is represented.</td>
                        </tr>
                    </tbody>
                </table>

### Text

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Your Data</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Legacy Connection</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Default Connection</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Special characters in file names
</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>Special characters are not allowed in file names. </p>
                                <p>

For example, special characters like periods are converted to number signs. 	
</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> 	Special characters are allowed. 
</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Characters in header field names	</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	Automatically removes leading spaces from header field names.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Automatically removes leading and trailing spaces from header field names.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Field separators	
</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>Recognizes only commas as field separators. </p>
                                <p> 

<b>Note:</b> You can manually override the detection.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p> 	Automatically detects the field separator. 

</p>
                                <p><b>Note:</b> You can manually override the detection.

</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Text enclosed with quotation marks	</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	Quotation marks used to enclose text values remain visible.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Quotation marks used to enclose text values are automatically hidden.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ANSI and OEM code pages</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	ANSI and OEM code pages are supported.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">	ANSI an OEM code pages are automatically converted to be cross-platform compatible. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BOM code pages	 </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">	Inconsistently supports BOM code pages.	 </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">	Supports BOM code pages.  </td>
                        </tr>
                    </tbody>
                </table>

## Data type detection

The following tables show some examples of how data type is detected and how certain values are displayed in Tableau when using the legacy and default connection types.

### Excel

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Data Type Detection</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Legacy Connection</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Default Connection</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Columns	</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>Data type of a column is determined by the first 8 rows.	</p>
                                <p>&nbsp;</p>
                                <p><b>Note:</b> After the data type of a column in the table has been determined, it cannot be changed.</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Data type of a column is determined by the 95% of the first 10000 rows.</p>
                                <p>&nbsp;</p>
                                <p><b>Note:</b> You can manually override the detection.</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Date values without time</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	Date values are assigned a datetime data type.	</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">	Date values without time are assigned a date data type. Date values with time are assigned a datetime data type. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Number values	

</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	All number values are represented as real numbers. 

</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Number values without decimal points are represented as integers. 

</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"> Null values</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	If a column contains a null cell, the data type for the column is automatically designated as a string data type.	</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Null cells do not affect data type detection. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Reference errors or empty	cells</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	If a column contains cells with reference errors or empty cells, the entire column is interpreted as a string data type. 	</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> 	Reference errors or cells with no values do not affect the data type detection.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Overriding data type detection	
</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">	After the data type of a column in the table has been determined, it cannot be changed. 

	
</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">

	Data type of a column can be changed after the automatic detection. 
</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Time value precision</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The smallest measurement of time values is whole seconds. </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> 	The smallest measurement of time values is fractional seconds. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DecimalSymbol and CurrencyDecimalSymbol schema.ini values </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Both DecimalSymbol and CurrencyDecimalSymbol schema.ini values are recognized.	 </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">DecimalSymbol and CurrencyDecimalSymbol scheam.ini values are recognized. However if both values are used, DecimalSymbol takes precedence.  </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cells formatted as text
</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">The data type of a column is detected as a string data type when cells are formatted as text using the Format Cells option in Excel.
</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Does not support cell formatting configured using the Format Cells option in Excel.

</td>
                        </tr>
                    </tbody>
                </table>

### Text

  
| Data Type Detection | Legacy Connection | Default Connection (8.2 and later) |
| --- | --- | --- |
| Columns | Data type of a column is determined by the first 25 rows. | Data type of a column is determined by the first 1024 rows. |
| Boolean (True/False) values | Boolean values are assigned the string data type. | Boolean values are assigned the boolean data type. |
| Values that become null | Spaces in a cell, whether enclosed in quotation marks or not, are treated as null values. Columns with null values are detected as the string data type. | Two field separators in a row are treated as a null value. Null values are ignored during data type detection. |

## Data source connection properties

The following table shows examples of the differences in data source connection properties in Tableau when using the legacy and default connection types.

  
| Property | Legacy Connection | Default Connection |
| --- | --- | --- |
| Custom SQL | Custom SQL is allowed. | Does not allow the use of Custom SQL. |
| Join type | Allows left, right, and inner join types. | Allows left, right, inner, and full outer join types. |
| Join operators | Allows equal to (=), greater than (>), greater than or equal to (>=), less than (<), less than or equal to (<=), and not equal to (<>) join operators. | Allows equal to (=) join operators. |