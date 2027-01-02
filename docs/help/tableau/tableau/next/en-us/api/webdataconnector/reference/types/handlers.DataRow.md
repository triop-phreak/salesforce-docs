---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7342f543613be4e119824b8041e300a4579c46f75b5b28fa742ec984204b5aaf
title: DataRow | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/webdataconnector/reference/types/handlers.DataRow.md
canonical_url: https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/handlers.DataRow.html
source_site: help.tableau.com
content_type: documentation
content_hash: 7ce677b75d8f4029884b290ace3a07ea638ca6cd4a9c93a8c06b4c1f5be7f181
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/modules/handlers.html)
- [DataRow](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/handlers.DataRow.html)

# Type alias DataRow

DataRow: Record<string, string | number | boolean | object | null\>

Represents a single row of data in a [DataTable](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/handlers.DataTable.html), where each property corresponds to a column.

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