---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a4de0fb2b2f35f70ab62f3ef4bb162e273d0f60705069cd75cc97a8375b459b
title: TacoFileParserName | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/webdataconnector/reference/types/handlers.TacoFileParserName.md
canonical_url: https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/handlers.TacoFileParserName.html
source_site: help.tableau.com
content_type: documentation
content_hash: 1c4bd2a0e2b9aff7c83d1f96f3e0bfb047eac7b84e2e7f837ce75676055a7984
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/modules/handlers.html)
- [TacoFileParserName](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/handlers.TacoFileParserName.html)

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