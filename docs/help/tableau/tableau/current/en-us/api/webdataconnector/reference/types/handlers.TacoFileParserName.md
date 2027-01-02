---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c33ae1853cf70e911df32b4bb563d372a3842e4b11904068137dca2a52dc650
title: TacoFileParserName | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/types/handlers.TacoFileParserName.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.TacoFileParserName.html
source_site: help.tableau.com
content_type: documentation
content_hash: 0f9e192f8c4f444ad3faaefade5ae29eeb17379bd7c2812351c6496ec005912a
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/handlers.html)
- [TacoFileParserName](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.TacoFileParserName.html)

# Type alias TacoFileParserName

TacoFileParserName: "taco:excel-file-parser" | "taco:csv-file-parser" | "taco:parquet-file-parser" | "taco:data-file-parser"

Represents the name of a built-in Taco file parser.

#### Example

```ts
const parserName: TacoFileParserName = 'taco:csv-file-parser';
```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

Generated using [TypeDoc](https://typedoc.org/)