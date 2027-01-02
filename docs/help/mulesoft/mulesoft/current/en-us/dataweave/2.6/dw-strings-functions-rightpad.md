---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0c30a6e23dda41735ddd8d86a8a6f60d52f34291bbb992fb7ab85e8533692e88
title: rightPad
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-strings-functions-rightpad.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-strings-functions-rightpad
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 226a9d07e6e4a88cfbe2cb518a89d6c562b58d2eed999f431ddb559462f11b37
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

# rightPad

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## rightPad(text: String, size: Number, padChar: String = " "): String

The specified `text` is _right_\-padded to the `size` using the `padText`. By default `padText` is
`" "`.

Returns right padded `String` or original `String` if no padding is necessary.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>size</code></p></td><td><p>The size to pad to.</p></td></tr><tr><td><p><code>padText</code></p></td><td><p>The text to pad with. It defaults to one space if not specified.</p></td></tr></tbody></table>

### Example

This example shows how `rightPad` behaves with different inputs and sizes.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a": rightPad(null, 3),
  "b": rightPad("", 3),
  "c": rightPad("bat", 5),
  "d": rightPad("bat", 3),
  "e": rightPad("bat", -1)
}
```

#### Output

```JSON
{
  "a": null,
  "b": "   ",
  "c": "bat  ",
  "d": "bat",
  "e": "bat"
}
```

## rightPad(text: Null, size: Any, padText: Any = " "): Null

Helper function that enables `rightPad` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
