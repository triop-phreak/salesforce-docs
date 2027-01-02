---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29c728d03842b6de0c2ea9a8b553e64c194e9f32966390e1d5582ccc434aa801
title: VizLoadErrorEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/VizLoadErrorEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/VizLoadErrorEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: c5514b535ffc60123ae628d08d51118fb6b8d3ba4a292c231c130ab34a5133c0
description: Documentation for Tableau Embedding API
---
- VizLoadErrorEvent

# Interface VizLoadErrorEvent

An event that signals an error while loading the webcomponent.

interface VizLoadErrorEvent {  
    [errorCode](#errorcode): [EmbeddingErrorCodes](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/EmbeddingErrorCodes.html);  
    [message](#message): string;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:201

##### Index

### Properties

[errorCode](#errorcode) [message](#message)

## Properties

### `Readonly`errorCode[](#errorcode)

errorCode: [EmbeddingErrorCodes](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/EmbeddingErrorCodes.html)

#### Returns[](#returns)

The error code

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:210

### `Readonly`message[](#message)

message: string

#### Returns[](#returns-1)

The error message

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:205

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[errorCode](#errorcode)[message](#message)