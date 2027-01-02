---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 092434696f6033d7b43edb874e7a3a64bd8a18317e21aabd0850d876ff98aa8f
title: SummaryDataChangedEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/SummaryDataChangedEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/SummaryDataChangedEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3a6a023d476729ef5460209b1336194c37be342474da47702c3bdb0ebf427879
description: Documentation for Tableau Embedding API
---
- SummaryDataChangedEvent

# Interface SummaryDataChangedEvent`Experimental`

An event which is raised when summary data is changed for a worksheet or when a worksheet's data source is refreshed.

interface SummaryDataChangedEvent {  
    [sheet](#sheet): [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html);  
    [worksheet](#worksheet): [Worksheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Worksheet.html);  
}

#### Hierarchy ([View Summary](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/hierarchy.html#SummaryDataChangedEvent))

- [TableauWorksheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html)
    - SummaryDataChangedEvent

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:68

##### Index

### Properties

[sheet](#sheet) [worksheet](#worksheet)

## Properties

### `Readonly` `Experimental`sheet[](#sheet)

sheet: [Sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Sheet.html)

#### Returns[](#returns)

The sheet which was the source of this event.

Inherited from [TableauWorksheetEvent](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html).[sheet](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauWorksheetEvent.html#sheet)

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:40

### `Readonly` `Experimental`worksheet[](#worksheet)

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

Properties

[sheet](#sheet)[worksheet](#worksheet)