---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 521c0997c42cd6018b7fe6dc6e5719b2a2965a2957b258c32c5e0fb3ed112277
title: PulseFiltersChangedEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/PulseFiltersChangedEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/PulseFiltersChangedEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 99afc3583af2c3b7bb1213b3812e5867acd05f70905745ee796bb14d6eff8d9c
description: Documentation for Tableau Embedding API
---
- PulseFiltersChangedEvent

# Interface PulseFiltersChangedEvent

Event which is triggered when the Pulse filters change

interface PulseFiltersChangedEvent {  
    [fieldNames](#fieldnames): string\[\];  
    [getFiltersAsync](#getfiltersasync-1)(): Promise<[PulseFilter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/PulseFilter.html)\[\]\>;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:216

##### Index

### Methods

[getFiltersAsync](#getfiltersasync)

### Properties

[fieldNames](#fieldnames)

## Methods

### getFiltersAsync[](#getfiltersasync)

- getFiltersAsync(): Promise<[PulseFilter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/PulseFilter.html)\[\]\>[](#getfiltersasync-1)
    
    #### Returns Promise<[PulseFilter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/PulseFilter.html)\[\]\>
    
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