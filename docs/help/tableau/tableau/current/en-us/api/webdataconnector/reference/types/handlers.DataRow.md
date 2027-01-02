---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d45711dd894577d08e5c2f99872e017f7b484caebabe0adcf1d4f564b163aa81
title: DataRow | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/types/handlers.DataRow.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.DataRow.html
source_site: help.tableau.com
content_type: documentation
content_hash: 9b7ba659c37d1e1e7240f770a8893da785510e7717e0c35d9314f7cd9a096d2a
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/handlers.html)
- [DataRow](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/handlers.DataRow.html)

# Type alias DataRow

DataRow: Record<string, string | number | boolean | object | null\>

Represents a single row of data in a [DataTable](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html), where each property corresponds to a column.

#### Example

```ts
const dataRow: DataRow = {  column1: 'value1',  column2: 42,  column3: true,  // other columns...};
```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

Generated using [TypeDoc](https://typedoc.org/)