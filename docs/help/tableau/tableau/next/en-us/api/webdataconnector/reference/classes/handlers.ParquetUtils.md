---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36127c530d71e838101271e953c43f15a0157d47501395e779671cf47e6fb87b
title: ParquetUtils | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/webdataconnector/reference/classes/handlers.ParquetUtils.md
canonical_url: https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/classes/handlers.ParquetUtils.html
source_site: help.tableau.com
content_type: documentation
content_hash: facf2580a4f9314d72f9532957f41646962d6a8b93578ff8e0fcea7d4c7b2831
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/modules/handlers.html)
- [ParquetUtils](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/classes/handlers.ParquetUtils.html)

# Class ParquetUtils

#### Hierarchy

- ParquetUtils

##### Index

### Properties

[parse](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/classes/handlers.ParquetUtils.html#parse)

## Properties

### `Static` parse[](#parse)

parse: ((data, tableName) => Promise<[DataTable](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html)\>)

#### Type declaration

- - (data, tableName): Promise<[DataTable](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html)\>
    - A utility method to parse Parquet data into a [DataTable](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html) object.
        
        This function returns a Promise that resolves to a DataTable object.
        
        #### Parameters
        
        - ##### data: Uint8Array
        - ##### tableName: string
        
        #### Returns Promise<[DataTable](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html)\>
        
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