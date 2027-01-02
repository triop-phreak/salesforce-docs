---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5c8b11484f4eeeed6708f02cfee1a6cec97313ad067e4bcdb9dc50a68967ed5
title: ToolbarStateChangedEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/ToolbarStateChangedEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/ToolbarStateChangedEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 57899a1a0191f9c4df388606388eeb6b17207bdc468fd2da170dde8f8791cef8
description: Documentation for Tableau Embedding API
---
- ToolbarStateChangedEvent

# Interface ToolbarStateChangedEvent

An event which is raised when a toolbar button or control becomes available or becomes unavailable.

interface ToolbarStateChangedEvent {  
    [canRedo](#canredo): boolean;  
    [canUndo](#canundo): boolean;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:109

##### Index

### Properties

[canRedo](#canredo) [canUndo](#canundo)

## Properties

### `Readonly`canRedo[](#canredo)

canRedo: boolean

Gets the staus of Redo button in the toolbar.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:113

### `Readonly`canUndo[](#canundo)

canUndo: boolean

Gets the staus of Undo button in the toolbar.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:118

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[canRedo](#canredo)[canUndo](#canundo)