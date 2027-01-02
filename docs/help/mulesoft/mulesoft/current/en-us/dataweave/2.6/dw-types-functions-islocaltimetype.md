---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9490c67f9960847335f42225f4275756b8824bcb925142ca08aaaf45b4d60d06
title: isLocalTimeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-islocaltimetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-islocaltimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d9bd955ba8b4bfc6827920c372499ab469bdf631bb6db3e168f2e08fc720e326
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
---
product: DataWeave
version: 2.6
---

# isLocalTimeType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isLocalTimeType(t: Type): Boolean

Returns `true` if the input is the LocalTime type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isLocalTimeType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ALocalTime = LocalTime
output application/json
---
{
   a: isLocalTimeType(ALocalTime),
   b: isLocalTimeType(LocalTime),
   c: isLocalTimeType(String),
}
```

#### Output

```Json
{
  "a": true,
  "b": true,
  "c": false
}
```
