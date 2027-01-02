---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ab5b69c741795457803720001e21698be12e07a37afb7d4870a5dfd0dd27cc2
title: TableauSheetEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/TableauSheetEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauSheetEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: bcc5ab8c9efb27ee4cdec5f2fe26dd68f1dbea2e9e79fdd01188f33d2b67f5bb
description: Documentation for Tableau Embedding API
---
- TableauSheetEvent

# Interface TableauSheetEvent

An event which is related to a particular Sheet (worksheet, dashboard, story) in the workbook.

interface TableauSheetEvent {  
    [sheet](#sheet): [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html);  
}

#### Hierarchy ([View Summary](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/hierarchy.html#TableauSheetEvent))

- TableauSheetEvent
    - [TableauWorksheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:36

##### Index

### Properties

[sheet](#sheet)

## Properties

### `Readonly`sheet[](#sheet)

sheet: [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html)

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