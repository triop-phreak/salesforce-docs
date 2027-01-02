---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56694b4083edbf23826f3044213cf745cde3e2728d1e3785d948f6842f7e25a0
title: ColumnHeader | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/types/handlers.ColumnHeader.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.ColumnHeader.html
source_site: help.tableau.com
content_type: documentation
content_hash: d0e8f53ba861f5a2f7c22cc02201726f3a991655395074b0f10fb472eb159a12
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/handlers.html)
- [ColumnHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.ColumnHeader.html)

# Type alias ColumnHeader

ColumnHeader: {  
    aggType?: [AggType](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.AggType.html);  
    alias?: string;  
    columnRole?: [ColumnRole](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.ColumnRole.html);  
    columnType?: [ColumnType](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.ColumnType.html);  
    dataType: [DataType](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.DataType.html);  
    description?: string;  
    filterable?: boolean;  
    foreignKey?: ColumnReference;  
    geoRole?: [GeographicRole](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.GeographicRole.html);  
    hidden?: boolean;  
    id: string;  
    numberFormat?: [NumberFormat](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.NumberFormat.html);  
    unitsFormat?: [UnitsFormat](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.UnitsFormat.html);  
}

The type for column metadata in a [DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html).

#### Type declaration

- ##### `Optional` aggType?: [AggType](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.AggType.html)
- ##### `Optional` alias?: string
- ##### `Optional` columnRole?: [ColumnRole](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.ColumnRole.html)
- ##### `Optional` columnType?: [ColumnType](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.ColumnType.html)
- ##### dataType: [DataType](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.DataType.html)
- ##### `Optional` description?: string
- ##### `Optional` filterable?: boolean
- ##### `Optional` foreignKey?: ColumnReference
- ##### `Optional` geoRole?: [GeographicRole](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.GeographicRole.html)
- ##### `Optional` hidden?: boolean
    
    FYI: this is not in the WDC docs
- ##### id: string
- ##### `Optional` numberFormat?: [NumberFormat](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.NumberFormat.html)
- ##### `Optional` unitsFormat?: [UnitsFormat](https://help.tableau.com/current/api/webdataconnector/en-us/reference/enums/app.UnitsFormat.html)

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

Generated using [TypeDoc](https://typedoc.org/)