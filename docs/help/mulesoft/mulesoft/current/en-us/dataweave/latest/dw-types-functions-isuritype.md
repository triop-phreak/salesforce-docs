---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f1a7f8d7a07b5df8ca71a870a0aee9f91582f3278f903c0ecbee689bf2b4340e
title: isUriType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isuritype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isuritype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 16a44577cb6269e0e9429569ea84b82899adc91d3087a06edfa9c897d4e84863
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
---

# isUriType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isUriType(t: Type): Boolean

Returns `true` if the input is the Uri type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isUriType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AUri = Uri
output application/json
---
{
   a: isUriType(AUri),
   b: isUriType(Uri),
   c: isUriType(String),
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
