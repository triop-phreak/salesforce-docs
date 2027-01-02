---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aca14e156027365da79692ff2b68948e76ee40863d4991681f38a50ca511a657
title: ParameterChangedEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/ParameterChangedEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/ParameterChangedEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 6ab34ac6bb0162205d8d4b8d8aeff259d478e35554f228b9f782c9b433504aa3
description: Documentation for Tableau Embedding API
---
- ParameterChangedEvent

# Interface ParameterChangedEvent

An event which is raised when the value of a parameter changes.

interface ParameterChangedEvent {  
    [getParameterAsync](#getparameterasync-1)(): Promise<[Parameter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Parameter.html)\>;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:99

##### Index

### Methods

[getParameterAsync](#getparameterasync)

## Methods

### getParameterAsync[](#getparameterasync)

- getParameterAsync(): Promise<[Parameter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Parameter.html)\>[](#getparameterasync-1)
    
    #### Returns Promise<[Parameter](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/Parameter.html)\>
    
    The parameter that was changed.
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:103

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Methods

[getParameterAsync](#getparameterasync)