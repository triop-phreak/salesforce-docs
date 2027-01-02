---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17b0a771f7a92f79304f46cb9a0d2db80cadeccd5522b573339a1d25773320ee
title: TableauEmbeddingError | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/TableauEmbeddingError.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/TableauEmbeddingError.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2a9888472556eadfe0940afb99cfa487bbba57e64e64d7c3f2ed04abd66e7963
description: Documentation for Tableau Embedding API
---
- TableauEmbeddingError

# Interface TableauEmbeddingError

Custom error class that extends the default JavaScript Error object.

interface TableauEmbeddingError {  
    [errorCode](#errorcode): [EmbeddingErrorCodes](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/EmbeddingErrorCodes.html);  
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

errorCode: [EmbeddingErrorCodes](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/EmbeddingErrorCodes.html)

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