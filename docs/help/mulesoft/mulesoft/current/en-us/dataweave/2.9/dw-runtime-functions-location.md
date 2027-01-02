---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dd93aed8dbbad60b209df9564a373703a6d01084bf92c0b79b37133ce90bbb24
title: location
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-runtime-functions-location.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-runtime-functions-location
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 939462a859c1cac04fe5477c85f744860659402c4404de3a02d504f95a58af26
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.9"
latest: false
---
---
product: DataWeave
version: 2.9
---

# location

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## location(value: Any): Location

Returns the location of a given value, or `null` if the location can’t be traced back to a DataWeave
file.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>value</code></p></td><td><p>A value of any type.</p></td></tr></tbody></table>

### Example

This example returns the location that defines the function `sqrt` in the `dw::Core` module.

#### Source

```DataWeave
%dw 2.0
import location from dw::Runtime
output application/json
---
location(sqrt)
```

#### Output

```JSON
{
  "uri": "/dw/Core.dwl",
  "nameIdentifier": "dw::Core",
  "startLine": 5797,
  "startColumn": 36,
  "endLine": 5797,
  "endColumn": 77
}
```
