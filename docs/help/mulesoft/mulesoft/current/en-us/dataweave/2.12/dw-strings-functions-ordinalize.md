---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6eeee76287805733247f9db3c42bcb97b38a0af84974e14276fed0e23d133ea2
title: ordinalize
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-strings-functions-ordinalize.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-strings-functions-ordinalize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d63da56dfe3946a991a1ca0f7c7b9e58f389b98e4a8bfe7912f8fe066b2015f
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

# ordinalize

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## ordinalize(num: Number): String

Returns a number as an ordinal, such as `1st` or `2nd`.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>num</code></p></td><td><p>An input number to return as an ordinal.</p></td></tr></tbody></table>

### Example

This example returns a variety of input numbers as ordinals.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a" : ordinalize(1),
  "b": ordinalize(2),
  "c": ordinalize(5),
  "d": ordinalize(103)
}
```

#### Output

```JSON
{
   "a": "1st",
   "b": "2nd",
   "c": "5th",
   "d": "103rd"
}
```

## ordinalize(num: Null): Null

Helper function that enables `ordinalize` to work with a `null` value.
