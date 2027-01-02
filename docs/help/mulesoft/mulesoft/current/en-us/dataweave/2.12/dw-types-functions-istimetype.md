---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bd4f7711c656393c5b2c1f05aedcae100979a9e10d98ed0a2521dd3984e737d7
title: isTimeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-istimetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-istimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2dbdfa34395beaa7b1b03007c9614b4d9d877c5ded04590599ce94551150ea7c
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
---

# isTimeType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isTimeType(t: Type): Boolean

Returns `true` if the input is the Time type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isTimeType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ATime = Time
output application/json
---
{
   a: isTimeType(ATime),
   b: isTimeType(Time),
   c: isTimeType(String),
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
