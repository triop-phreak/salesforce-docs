---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 74586ee643a2e38fde1dd983b31cce8fb0303e61de80ee93cf2cd11ae471ac13
title: isRegexType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-isregextype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-isregextype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3004e848ccd771fefbea99b88af2621403b47c3ed22c6738fda27a5a24cb16c2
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

# isRegexType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isRegexType(t: Type): Boolean

Returns `true` if the input is the Regex type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isRegexType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ARegex = Regex
output application/json
---
{
   a: isRegexType(ARegex),
   b: isRegexType(Regex),
   c: isRegexType(Boolean),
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
