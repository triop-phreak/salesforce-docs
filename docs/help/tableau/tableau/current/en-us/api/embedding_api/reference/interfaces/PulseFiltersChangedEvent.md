---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 649dd8f3b93a28983916215fb5abd32827347135666bcd154e6e7a579074aa4a
title: PulseFiltersChangedEvent | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/PulseFiltersChangedEvent.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFiltersChangedEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: a1bd562ba3f3cf4e29ca4ca728f4b1c116d3a221943bee4fb1a2225d1c2c89d7
description: Documentation for Tableau Embedding API
---
- PulseFiltersChangedEvent

# Interface PulseFiltersChangedEvent

Event which is triggered when the Pulse filters change

interface PulseFiltersChangedEvent {  
    [fieldNames](#fieldnames): string\[\];  
    [getFiltersAsync](#getfiltersasync-1)(): Promise<[PulseFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html)\[\]\>;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:216

##### Index

### Methods

[getFiltersAsync](#getfiltersasync)

### Properties

[fieldNames](#fieldnames)

## Methods

### getFiltersAsync[](#getfiltersasync)

- getFiltersAsync(): Promise<[PulseFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html)\[\]\>[](#getfiltersasync-1)
    
    #### Returns Promise<[PulseFilter](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/PulseFilter.html)\[\]\>
    
    The PulseFilter array associated with the event containing the filters that were changed
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:225

## Properties

### `Readonly`fieldNames[](#fieldnames)

fieldNames: string\[\]

The names of the fields being filtered

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:220

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Methods

[getFiltersAsync](#getfiltersasync)

Properties

[fieldNames](#fieldnames)