---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5994b16898032ae265777a0913d61c7b1f5f9d35b7694467c44f1e96fcdd2d00
title: DataTableBuilder | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/classes/handlers.DataTableBuilder.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.DataTableBuilder.html
source_site: help.tableau.com
content_type: documentation
content_hash: bb18de98c9b2dbd5b138e410510630a5f2e077d90fb577a606821923d9c7abf3
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/handlers.html)
- [DataTableBuilder](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.DataTableBuilder.html)

# Class DataTableBuilder

A builder class for constructing and modifying a DataTable instance within a DataContainer.

This class provides methods to add row/s and add column header/s to a DataTable.

#### Example

```ts
const dataContainerBuilder = Parser.createContainerBuilder(initialDataContainer);const { tableBuilder } = dataContainerBuilder.getTable('myTable');// Add row and column header for a specific tabletableBuilder.addColumnHeader({ name: 'column1', dataType: 'string' });tableBuilder.addColumnHeader({ name: 'column2', dataType: 'string' });tableBuilder.addRow({ column1: 'value1', column2: 'value2' });// Get the final DataContainerconst finalDataContainer = dataContainerBuilder.getDataContainer();
```

#### Hierarchy

- DataTableBuilder

##### Index

### Methods

[addColumnHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.DataTableBuilder.html#addColumnHeader) [addColumnHeaders](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.DataTableBuilder.html#addColumnHeaders) [addRow](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.DataTableBuilder.html#addRow) [addRows](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.DataTableBuilder.html#addRows)

## Methods

### addColumnHeader[](#addColumnHeader)

- addColumnHeader(column): void[](#addColumnHeader.addColumnHeader-1)
- Adds a single column header to the DataTable.
    
    #### Parameters
    
    - ##### column: [ColumnHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.ColumnHeader.html)
        
        The column header to add to the DataTable.
    
    #### Returns void

### addColumnHeaders[](#addColumnHeaders)

- addColumnHeaders(colHeaders): void[](#addColumnHeaders.addColumnHeaders-1)
- Adds multiple column headers to the DataTable.
    
    #### Parameters
    
    - ##### colHeaders: [ColumnHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.ColumnHeader.html)\[\]
        
        The array of column headers to add to the DataTable.
    
    #### Returns void

### addRow[](#addRow)

- addRow(row): void[](#addRow.addRow-1)
- Adds a single row to the DataTable.
    
    #### Parameters
    
    - ##### row: [DataRow](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.DataRow.html)
        
        The row to add to the DataTable.
    
    #### Returns void

### addRows[](#addRows)

- addRows(rows): void[](#addRows.addRows-1)
- Adds multiple rows to the DataTable.
    
    #### Parameters
    
    - ##### rows: [DataRow](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.DataRow.html)\[\]
        
        The array of rows to add to the DataTable.
    
    #### Returns void

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

### On This Page

- [addColumnHeader](#addColumnHeader)
- [addColumnHeaders](#addColumnHeaders)
- [addRow](#addRow)
- [addRows](#addRows)

Generated using [TypeDoc](https://typedoc.org/)