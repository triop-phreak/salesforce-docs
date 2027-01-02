---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80dadfbe5887e1369fa6086a3ae7588023c7c451d74d2df1786d5157062ce64a
title: Encoding | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/Encoding.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/Encoding.html
source_site: help.tableau.com
content_type: documentation
content_hash: cb5729fc1bbc3ef57ed58a5aba6a0826953a0da9399f7d17815ce15b6b8a8c89
description: Documentation for Tableau Embedding API
---
- Encoding

# Interface Encoding

interface Encoding {  
    [field](#field): [FieldInstance](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/FieldInstance.html);  
    [fieldEncodingId](#fieldencodingid): string;  
    [id](#id): string;  
    [type](#type): [EncodingType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/EncodingType.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/VisualModelInterface.ts:28

##### Index

### Properties

[field](#field) [fieldEncodingId](#fieldencodingid) [id](#id) [type](#type)

## Properties

### `Readonly`field[](#field)

field: [FieldInstance](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/FieldInstance.html)

#### Returns[](#returns)

Field and its properties

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/VisualModelInterface.ts:49

### `Readonly`fieldEncodingId[](#fieldencodingid)

fieldEncodingId: string

#### Returns[](#returns-1)

The unique representation of the encodings, This allows to identify the duplicate fields that are added to encodings.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/VisualModelInterface.ts:39

### `Readonly`id[](#id)

id: string

#### Returns[](#returns-2)

inbuilt encoding type or the custom encoding

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/VisualModelInterface.ts:32

### `Readonly`type[](#type)

type: [EncodingType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/EncodingType.html)

#### Returns[](#returns-3)

type of the encoding

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/VisualModelInterface.ts:44

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[field](#field)[fieldEncodingId](#fieldencodingid)[id](#id)[type](#type)