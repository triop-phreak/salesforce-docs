---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d19f4157831d4bd5fc8dbb78ff1874848b0f572089361caa197506f5cc83bef3
title: WorkbookPublishedAsEvent | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/WorkbookPublishedAsEvent.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/WorkbookPublishedAsEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: b8c4a892801507826cee22c1836a3a76a2147ed883391b0a2d7f6a9ab805d3fb
description: Documentation for Tableau Embedding API
---
- WorkbookPublishedAsEvent

# Interface WorkbookPublishedAsEvent

An event which is raised when the workbook is published using embedded web authoring.

interface WorkbookPublishedAsEvent {  
    [newUrl](#newurl): string;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:126

##### Index

### Properties

[newUrl](#newurl)

## Properties

### `Readonly`newUrl[](#newurl)

newUrl: string

#### Returns[](#returns)

The URL of the newly saved workbook.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:130

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[newUrl](#newurl)