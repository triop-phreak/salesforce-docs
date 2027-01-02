---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a35fdd9b631f41622878e006ff385070209ccfa9dd459d95358bc49b30f427c
title: MarkInfo | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/MarkInfo.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/MarkInfo.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3465c4002cabc22a210e11186a60275a73766253041e46869fa967aa32412664
description: Documentation for Tableau Embedding API
---
- MarkInfo

# Interface MarkInfo

Represents a mark in a worksheet.

interface MarkInfo {  
    [color](#color): string;  
    [tupleId](#tupleid)?: number;  
    [type](#type): [MarkType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/MarkType.html);  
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

type: [MarkType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/MarkType.html)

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