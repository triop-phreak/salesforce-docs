---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c9eb9ad664d5da3cac1a1d1825e6fa7de23f2507b3b0308fdebb326fc2d837ed
title: isTimeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-istimetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-istimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b602fea22c75016dba7c5a7b83f37b5f95d748658b0ead504666f18feb60c246
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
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
