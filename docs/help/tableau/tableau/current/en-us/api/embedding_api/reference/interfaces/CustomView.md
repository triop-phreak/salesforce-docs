---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0cdae086a5987e41730f50c809cac37fc51393815495b1c7404463072e3fa96
title: CustomView | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/CustomView.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CustomView.html
source_site: help.tableau.com
content_type: documentation
content_hash: c7a7e032a0bf607d866d27e950d73bb85fbd6a3f768bf5cf3db8408fc17fe3d2
description: Documentation for Tableau Embedding API
---
- CustomView

# Interface CustomView

A named snapshot of the workbook at a specific moment.

interface CustomView {  
    [default](#default): boolean;  
    [name](#name): string;  
    [ownerName](#ownername): string;  
    [shared](#shared): boolean;  
    [url](#url): string;  
    [workbook](#workbook): [Workbook](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Workbook.html);  
    [saveAsync](#saveasync-1)(): Promise<CustomView\>;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/WorkbookInterface.ts:103

##### Index

### Methods

[saveAsync](#saveasync)

### Properties

[default](#default) [name](#name) [ownerName](#ownername) [shared](#shared) [url](#url) [workbook](#workbook)

## Methods

### saveAsync[](#saveasync)

- saveAsync(): Promise<CustomView\>[](#saveasync-1)
    
    Updates an existing custom view
    
    #### Returns Promise<CustomView\>
    
    - Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/WorkbookInterface.ts:137

## Properties

### default[](#default)

default: boolean

Gets or sets whether this is the default custom view.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/WorkbookInterface.ts:117

### name[](#name)

name: string

Gets or sets the user-friendly name for the custom view

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/WorkbookInterface.ts:107

### `Readonly`ownerName[](#ownername)

ownerName: string

Gets the user that created the custom view.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/WorkbookInterface.ts:122

### shared[](#shared)

shared: boolean

Gets or sets whether the custom view is public or private.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/WorkbookInterface.ts:112

### `Readonly`url[](#url)

url: string

Unique URL to load this view again.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/WorkbookInterface.ts:127

### `Readonly`workbook[](#workbook)

workbook: [Workbook](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Workbook.html)

Gets the [Workbook](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Workbook.html) to which this [CustomView](#) belongs.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/WorkbookInterface.ts:132

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Methods

[saveAsync](#saveasync)

Properties

[default](#default)[name](#name)[ownerName](#ownername)[shared](#shared)[url](#url)[workbook](#workbook)