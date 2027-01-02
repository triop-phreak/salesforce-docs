---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b5d96385b2f839697e6cee487aa161558813a50f878af06c6aa0ccb5aa7ab22
title: TableauSheetEvent | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/TableauSheetEvent.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/TableauSheetEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: bd765cc1896891d497d87871944b8624329798d5464aebe3da85ddddac101cad
description: Documentation for Tableau Embedding API
---
- TableauSheetEvent

# Interface TableauSheetEvent

An event which is related to a particular Sheet (worksheet, dashboard, story) in the workbook.

interface TableauSheetEvent {  
    [sheet](#sheet): [Sheet](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Sheet.html);  
}

#### Hierarchy ([View Summary](https://help.tableau.com/current/api/embedding_api/en-us/reference/hierarchy.html#TableauSheetEvent))

- TableauSheetEvent
    - [TableauWorksheetEvent](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:36

##### Index

### Properties

[sheet](#sheet)

## Properties

### `Readonly`sheet[](#sheet)

sheet: [Sheet](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Sheet.html)

#### Returns[](#returns)

The sheet which was the source of this event.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:40

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[sheet](#sheet)