---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18d78a21d9fce8cadb1506afc3c18c1a2bbf1d73e737dda8eef857ecd35c0c12
title: VizLoadErrorEvent | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/VizLoadErrorEvent.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/VizLoadErrorEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 602fdc319eb9a1c565ed49030a6ddccd1e1a8340f3467145d0f6b63b4c5f1b0e
description: Documentation for Tableau Embedding API
---
- VizLoadErrorEvent

# Interface VizLoadErrorEvent

An event that signals an error while loading the webcomponent.

interface VizLoadErrorEvent {  
    [errorCode](#errorcode): [EmbeddingErrorCodes](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/EmbeddingErrorCodes.html);  
    [message](#message): string;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:201

##### Index

### Properties

[errorCode](#errorcode) [message](#message)

## Properties

### `Readonly`errorCode[](#errorcode)

errorCode: [EmbeddingErrorCodes](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/EmbeddingErrorCodes.html)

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