---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df2599dcba8b277ef9734c13a01db0125a4e616b05545a74a39e772147194a50
title: TableauWorksheetEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/TableauWorksheetEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: dd78192e8cb1c96e9747929d75ebaa27c6f95228322b1e60f9e04e29e23cd3ac
description: Documentation for Tableau Embedding API
---
- TableauWorksheetEvent

# Interface TableauWorksheetEvent

An event which is related to a particular Worksheet in the workbook.

interface TableauWorksheetEvent {  
    [sheet](#sheet): [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html);  
    [worksheet](#worksheet): [Worksheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Worksheet.html);  
}

#### Hierarchy ([View Summary](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/hierarchy.html#TableauWorksheetEvent))

- [TableauSheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauSheetEvent.html)
    - TableauWorksheetEvent
        - [CustomMarkContextMenuEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/CustomMarkContextMenuEvent.html)
        - [FilterChangedEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/FilterChangedEvent.html)
        - [MarksSelectedEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/MarksSelectedEvent.html)
        - [SummaryDataChangedEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/SummaryDataChangedEvent.html)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:46

##### Index

### Properties

[sheet](#sheet) [worksheet](#worksheet)

## Properties

### `Readonly`sheet[](#sheet)

sheet: [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html)

#### Returns[](#returns)

The sheet which was the source of this event.

Inherited from [TableauSheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauSheetEvent.html).[sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauSheetEvent.html#sheet)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:40

### `Readonly`worksheet[](#worksheet)

worksheet: [Worksheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Worksheet.html)

#### Returns[](#returns-1)

The worksheet which was the source of this event.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:50

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[sheet](#sheet)[worksheet](#worksheet)