---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72093f228300705361b4dcb5dafd4fd4d1807072700ed9834f9b78990af7ad31
title: FilterChangedEvent | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/FilterChangedEvent.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/FilterChangedEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 419259955dca9954de4c49596a04cec6ce79de803f5921253d46c9254283d4fd
description: Documentation for Tableau Embedding API
---
- FilterChangedEvent

# Interface FilterChangedEvent

An event which is related to a particular Worksheet in the workbook.

interface FilterChangedEvent {  
    [fieldName](#fieldname): string;  
    [sheet](#sheet): [Sheet](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Sheet.html);  
    [worksheet](#worksheet): [Worksheet](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Worksheet.html);  
    [getFilterAsync](#getfilterasync-1)(): Promise<[Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html)\>;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/current/api/embedding_api/en-us/reference/hierarchy.html#FilterChangedEvent))

- [TableauWorksheetEvent](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html)
    - FilterChangedEvent

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:84

##### Index

### Methods

[getFilterAsync](#getfilterasync)

### Properties

[fieldName](#fieldname) [sheet](#sheet) [worksheet](#worksheet)

## Methods

### getFilterAsync[](#getfilterasync)

- getFilterAsync(): Promise<[Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html)\>[](#getfilterasync-1)
    
    #### Returns Promise<[Filter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Filter.html)\>
    
    The Filter object associated with the event.
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:93

## Properties

### `Readonly`fieldName[](#fieldname)

fieldName: string

#### Returns[](#returns)

The name of the field being filtered.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:88

### `Readonly`sheet[](#sheet)

sheet: [Sheet](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Sheet.html)

#### Returns[](#returns-1)

The sheet which was the source of this event.

Inherited from [TableauWorksheetEvent](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html).[sheet](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html#sheet)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:40

### `Readonly`worksheet[](#worksheet)

worksheet: [Worksheet](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Worksheet.html)

#### Returns[](#returns-2)

The worksheet which was the source of this event.

Inherited from [TableauWorksheetEvent](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html).[worksheet](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html#worksheet)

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