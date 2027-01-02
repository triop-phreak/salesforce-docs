---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f20a1285239fe6e705c96415377fd808aad1f11f2742e64b2f669fc3da666b43
title: HandlerInput | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/types/app.HandlerInput.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.HandlerInput.html
source_site: help.tableau.com
content_type: documentation
content_hash: 1c750316ac6c4f326fb05f9530af969698134f467bbefeffe4e821a151ac62cb
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/app.html)
- [HandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.HandlerInput.html)

# Type alias HandlerInput<Data>

HandlerInput<Data\>: [BasicHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html)<Data\> | [FileBasedHandlerInput](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html)<Data\>

Represents an input type for handlers, allowing flexibility between basic and file-based inputs.

#### Type Parameters

- #### Data = any
    
    The type of data that the handler input can carry.

#### Example

```ts
// Usage with basic handler inputconst basicHandlerInputObj: HandlerInput = { fetcher: 'my-fetcher', parser: 'my-parser', data: [],}// Usage with file-based handler inputconst fileBasedHandlerInputObj: HandlerInput = { fetcher: 'my-fetcher', parser: <TacoFileParserName>   // "taco:excel-file-parser" | "taco:csv-file-parser" | "taco:parquet-file-parser" | "taco:data-file-parser", data: [], name: 'table-name',}
```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

Generated using [TypeDoc](https://typedoc.org/)