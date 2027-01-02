---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5eb6c8ac7ef2edf245f836bd548137a44c93e86f87883763e5604e2fd204f65b
title: wrapWith
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-strings-functions-wrapwith.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-strings-functions-wrapwith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: acf83c42ba8c44ef2b0dfe35f8ac7ea4f2c985a59454119054e44bfcaf1282b1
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

# wrapWith

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## wrapWith(text: String, wrapper: String): String

Wraps the specified `text` with the given `wrapper`.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>wrapper</code></p></td><td><p>The content used to wrap.</p></td></tr></tbody></table>

### Example

This example shows how `wrapWith` behaves with different inputs and sizes.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a": wrapWith(null, "'"),
  "b": wrapWith("", "'"),
  "c": wrapWith("ab", "x"),
  "d": wrapWith("'ab'", "'"),
  "e": wrapWith("ab", "'")
}
```

#### Output

```JSON
{
  "a": null,
  "b": "''",
  "c": "xabx",
  "d": "''ab''",
  "e": "'ab'"
}
```

## wrapWith(text: Null, wrapper: Any): Null

Helper function that enables `wrapWith` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
