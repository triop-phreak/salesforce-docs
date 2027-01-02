---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15ed0c643af024fa3bd7aa6faa8ac25b826f0b28195a895abe9c388d8972619a
title: MarkInfo | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/MarkInfo.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/MarkInfo.html
source_site: help.tableau.com
content_type: documentation
content_hash: 02dbf4f363f76c5e8a30aec848786054dfaca1969e1449096611f91f6f29f128
description: Documentation for Tableau Embedding API
---
- MarkInfo

# Interface MarkInfo

Represents a mark in a worksheet.

interface MarkInfo {  
    [color](#color): string;  
    [tupleId](#tupleid)?: number;  
    [type](#type): [MarkType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/MarkType.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/SelectionInterfaces.ts:21

##### Index

### Properties

[color](#color) [tupleId?](#tupleid) [type](#type)

## Properties

### `Readonly` `Beta`color[](#color)

color: string

#### Returns[](#returns)

The RGBA value of this mark.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/SelectionInterfaces.ts:32

### `Optional`tupleId[](#tupleid)

tupleId?: number

#### Returns[](#returns-1)

Unique tuple representing this mark in a drawn visualization.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/SelectionInterfaces.ts:37

### `Readonly` `Beta`type[](#type)

type: [MarkType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/MarkType.html)

#### Returns[](#returns-2)

The type of this mark.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/SelectionInterfaces.ts:26

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[color](#color)[tupleId](#tupleid)[type](#type)