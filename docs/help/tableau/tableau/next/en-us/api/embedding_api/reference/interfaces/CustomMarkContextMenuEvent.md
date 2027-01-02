---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 193c8c6f05805f0e4a2a37cac57b278aecc1e6f16cd690e808a6c512c4f49985
title: CustomMarkContextMenuEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/CustomMarkContextMenuEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/CustomMarkContextMenuEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: ee866f1e51106fab68f50ab8c96ba0973fdd30b088e366ec17ef23fe873db7c2
description: Documentation for Tableau Embedding API
---
- CustomMarkContextMenuEvent

# Interface CustomMarkContextMenuEvent

An event which is raised when an embedded custom context menu item is clicked.

interface CustomMarkContextMenuEvent {  
    [sheet](#sheet): [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html);  
    [worksheet](#worksheet): [Worksheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Worksheet.html);  
    [getContextMenuId](#getcontextmenuid-1)(): string;  
    [getSelectedMarksAsync](#getselectedmarksasync-1)(): Promise<[MarksCollection](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/MarksCollection.html)\>;  
}

#### Hierarchy ([View Summary](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/hierarchy.html#CustomMarkContextMenuEvent))

- [TableauWorksheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html)
    - CustomMarkContextMenuEvent

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:73

##### Index

### Methods

[getContextMenuId](#getcontextmenuid) [getSelectedMarksAsync](#getselectedmarksasync)

### Properties

[sheet](#sheet) [worksheet](#worksheet)

## Methods

### getContextMenuId[](#getcontextmenuid)

- getContextMenuId(): string[](#getcontextmenuid-1)
    
    #### Returns string
    
    Id of clicked embedded menu item.
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:77

### getSelectedMarksAsync[](#getselectedmarksasync)

- getSelectedMarksAsync(): Promise<[MarksCollection](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/MarksCollection.html)\>[](#getselectedmarksasync-1)
    
    #### Returns Promise<[MarksCollection](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/MarksCollection.html)\>
    
    The collection of Marks that were selected.
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:81

## Properties

### `Readonly`sheet[](#sheet)

sheet: [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html)

#### Returns[](#returns)

The sheet which was the source of this event.

Inherited from [TableauWorksheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html).[sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html#sheet)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:40

### `Readonly`worksheet[](#worksheet)

worksheet: [Worksheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Worksheet.html)

#### Returns[](#returns-1)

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

[getContextMenuId](#getcontextmenuid)[getSelectedMarksAsync](#getselectedmarksasync)

Properties

[sheet](#sheet)[worksheet](#worksheet)