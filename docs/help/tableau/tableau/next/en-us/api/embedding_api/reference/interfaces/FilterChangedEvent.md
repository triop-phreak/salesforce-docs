---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3de40fd1343e295ee0fc082b86fdc807ab2bb395c6b2fc9dc7a3760cc7e9546
title: FilterChangedEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/FilterChangedEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/FilterChangedEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 59c533008f839087e1af98ccf4b09a501cf0a5fd091cbddee225e408c45907d0
description: Documentation for Tableau Embedding API
---
- FilterChangedEvent

# Interface FilterChangedEvent

An event which is related to a particular Worksheet in the workbook.

interface FilterChangedEvent {  
    [fieldName](#fieldname): string;  
    [sheet](#sheet): [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html);  
    [worksheet](#worksheet): [Worksheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Worksheet.html);  
    [getFilterAsync](#getfilterasync-1)(): Promise<[Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html)\>;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/hierarchy.html#FilterChangedEvent))

- [TableauWorksheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html)
    - FilterChangedEvent

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:84

##### Index

### Methods

[getFilterAsync](#getfilterasync)

### Properties

[fieldName](#fieldname) [sheet](#sheet) [worksheet](#worksheet)

## Methods

### getFilterAsync[](#getfilterasync)

- getFilterAsync(): Promise<[Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html)\>[](#getfilterasync-1)
    
    #### Returns Promise<[Filter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Filter.html)\>
    
    The Filter object associated with the event.
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:93

## Properties

### `Readonly`fieldName[](#fieldname)

fieldName: string

#### Returns[](#returns)

The name of the field being filtered.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:88

### `Readonly`sheet[](#sheet)

sheet: [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html)

#### Returns[](#returns-1)

The sheet which was the source of this event.

Inherited from [TableauWorksheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html).[sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html#sheet)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:40

### `Readonly`worksheet[](#worksheet)

worksheet: [Worksheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Worksheet.html)

#### Returns[](#returns-2)

The worksheet which was the source of this event.

Inherited from [TableauWorksheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html).[worksheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html#worksheet)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:50

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Methods

[getFilterAsync](#getfilterasync)

Properties

[fieldName](#fieldname)[sheet](#sheet)[worksheet](#worksheet)