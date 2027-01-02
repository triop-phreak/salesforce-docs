---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a12988254240f84ef9dcbf8da9d7dd3521e13ead804607b8f65eff3a600d635a
title: isWhitespace
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-strings-functions-iswhitespace.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-strings-functions-iswhitespace
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 956a6da6dd95e6f638ce82dfd018d1a7e076f0dcb84a2730a8a777e8a86b08a5
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
---
product: DataWeave
version: 2.3
---

# isWhitespace

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isWhitespace(String): Boolean

Checks if the `text` contains only whitespace.

_Introduced in DataWeave 2.2.0. Supported by Mule 4.2 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr></tbody></table>

### Example

This example shows how `isWhitespace` behaves with different inputs and sizes.

#### Source

```DataWeave
%dw 2.0
import isWhitespace from dw::core::Strings
output application/json
---
{
  "a": isWhitespace(null),
  "b": isWhitespace(""),
  "c": isWhitespace("  "),
  "d": isWhitespace("abc"),
  "e": isWhitespace("ab2c"),
  "f": isWhitespace("ab-c")
}
```

#### Output

```JSON
{
  "a": false,
  "b": true,
  "c": true,
  "d": false,
  "e": false,
  "f": false
}
```

## isWhitespace(Null): Boolean

Helper function that enables `isWhitespace` to work with a `null` value.
