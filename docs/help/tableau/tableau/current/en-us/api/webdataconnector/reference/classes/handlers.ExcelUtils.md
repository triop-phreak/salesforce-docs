---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04c8253e7e797edb2df3cc93708d86a2457beb5c92947cf2b8c4eab831a75e16
title: ExcelUtils | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/classes/handlers.ExcelUtils.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.ExcelUtils.html
source_site: help.tableau.com
content_type: documentation
content_hash: f52907118a4c0ddf19171fdf54757fc8412b15316f2dd76f2df921197b4a4df9
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/handlers.html)
- [ExcelUtils](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.ExcelUtils.html)

# Class ExcelUtils

#### Hierarchy

- ExcelUtils

##### Index

### Properties

[parse](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.ExcelUtils.html#parse)

## Properties

### `Static` parse[](#parse)

parse: ((data) => Promise<[DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html)\[\]\>)

#### Type declaration

- - (data): Promise<[DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html)\[\]\>
    - A utility method to parse Excel data into an array of [DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html).
        
        This function returns a Promise that resolves to an array of DataTable.
        
        #### Parameters
        
        - ##### data: Uint8Array
        
        #### Returns Promise<[DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html)\[\]\>
        
        #### Example
        
        ```ts
         import { ExcelUtils } from '@tableau/taco-toolkit/handlers' export default class MyParser extends Parser<Uint8Array> {   parse(data: Uint8Array, options: ParseOptions): DataContainer {     const result = await ExcelUtils.parse(data)     // result: an array of DataTable   } }
        ```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

### On This Page

- [parse](#parse)

Generated using [TypeDoc](https://typedoc.org/)