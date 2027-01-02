---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a66dc55ceb78720d8e129a66d753396cbad93d2c0070b007a06ff3f8fb76db6
title: TableauEmbeddingError | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/TableauEmbeddingError.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/TableauEmbeddingError.html
source_site: help.tableau.com
content_type: documentation
content_hash: 314bc893aa43b23ebfa6bc6f3801013ddc2cd29f5361dc5b86d042593db54a13
description: Documentation for Tableau Embedding API
---
- TableauEmbeddingError

# Interface TableauEmbeddingError

Custom error class that extends the default JavaScript Error object.

interface TableauEmbeddingError {  
    [errorCode](#errorcode): [EmbeddingErrorCodes](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/EmbeddingErrorCodes.html);  
    [message](#message): string;  
    [name](#name): string;  
    [stack](#stack)?: string;  
}

#### Hierarchy

- Error
    - TableauEmbeddingError

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/TableauError.ts:6

##### Index

### Properties

[errorCode](#errorcode) [message](#message) [name](#name) [stack?](#stack)

## Properties

### `Readonly`errorCode[](#errorcode)

errorCode: [EmbeddingErrorCodes](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/EmbeddingErrorCodes.html)

#### Returns[](#returns)

Tableau specific ErrorCode

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/TableauError.ts:10

### message[](#message)

message: string

Inherited from Error.message

- Defined in node\_modules/typescript/lib/lib.es5.d.ts:1077

### name[](#name)

name: string

Inherited from Error.name

- Defined in node\_modules/typescript/lib/lib.es5.d.ts:1076

### `Optional`stack[](#stack)

stack?: string

Inherited from Error.stack

- Defined in node\_modules/typescript/lib/lib.es5.d.ts:1078

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[errorCode](#errorcode)[message](#message)[name](#name)[stack](#stack)