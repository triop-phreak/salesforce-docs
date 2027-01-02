---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 919b1421986c570b3d080a841cc4d9bb49c72b7e7be6db565d2e3167cce8dd13
title: HandlerInput | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/webdataconnector/reference/types/app.HandlerInput.md
canonical_url: https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.HandlerInput.html
source_site: help.tableau.com
content_type: documentation
content_hash: 426fb12d13dfe60b41d88019c2876d9dcc7dc22ce6ca8682507a828e0df8f1ee
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/modules/app.html)
- [HandlerInput](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.HandlerInput.html)

# Type alias HandlerInput<Data>

HandlerInput<Data\>: [BasicHandlerInput](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/handlers.BasicHandlerInput.html)<Data\> | [FileBasedHandlerInput](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/handlers.FileBasedHandlerInput.html)<Data\>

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