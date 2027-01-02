---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af31e0fe2d14b5e94794e28a1a65f7c1bda960f30381451bd22b7b7709c1e557
title: ParquetUtils | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/classes/handlers.ParquetUtils.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.ParquetUtils.html
source_site: help.tableau.com
content_type: documentation
content_hash: d08406fc63d579112a3d74d5b6ba165abecb1c0aca4ca5f391c9995198f63bf6
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/handlers.html)
- [ParquetUtils](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.ParquetUtils.html)

# Class ParquetUtils

#### Hierarchy

- ParquetUtils

##### Index

### Properties

[parse](https://help.tableau.com/current/api/webdataconnector/en-us/reference/classes/handlers.ParquetUtils.html#parse)

## Properties

### `Static` parse[](#parse)

parse: ((data, tableName) => Promise<[DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html)\>)

#### Type declaration

- - (data, tableName): Promise<[DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html)\>
    - A utility method to parse Parquet data into a [DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html) object.
        
        This function returns a Promise that resolves to a DataTable object.
        
        #### Parameters
        
        - ##### data: Uint8Array
        - ##### tableName: string
        
        #### Returns Promise<[DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html)\>
        
        #### Example
        
        ```ts
         import { ParquetUtils } from '@tableau/taco-toolkit/handlers' export default class MyParser extends Parser<Uint8Array> {   parse(data: Uint8Array, options: ParseOptions): DataContainer {     const result = await ParquetUtils.parse(data, 'tablename')     // result: a DataTable object   } }
        ```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

### On This Page

- [parse](#parse)

Generated using [TypeDoc](https://typedoc.org/)