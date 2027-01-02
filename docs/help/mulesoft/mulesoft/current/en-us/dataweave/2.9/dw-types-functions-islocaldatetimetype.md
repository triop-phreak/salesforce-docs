---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 57063ccb1bda3245943072198583ef7785eaa61b4e6f5aba6969649cfc1037e2
title: isLocalDateTimeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-islocaldatetimetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-islocaldatetimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f926d894194b008b18841590775d6adccde07a4d5bb49f9e2f09b46fc1d9beb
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

# isLocalDateTimeType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isLocalDateTimeType(t: Type): Boolean

Returns `true` if the input is the LocalDateTime type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isLocalDateTimeType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ALocalDateTime = LocalDateTime
output application/json
---
{
   a: isLocalDateTimeType(ALocalDateTime),
   b: isLocalDateTimeType(LocalDateTime),
   c: isLocalDateTimeType(String),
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
