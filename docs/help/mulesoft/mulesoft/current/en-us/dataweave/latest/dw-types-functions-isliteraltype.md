---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 683fcceed012eddf5c30cd7b45ddfa0ffc656e4e68611229dfff23acf1cd00a7
title: isLiteralType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isliteraltype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isliteraltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 572a54bb1f0e090d8fe3351dd17cc0715076eac988c12b7f42379774cd58554d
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

# isLiteralType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isLiteralType(t: Type): Boolean

Returns `true` if the input is the Literal type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isLiteralType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ALiteralType = "Mariano"
output application/json
---
{
   a: isLiteralType(ALiteralType),
   b: isLiteralType(Boolean)
}
```

#### Output

```Json
{
  "a": true,
  "b": false
}
```
