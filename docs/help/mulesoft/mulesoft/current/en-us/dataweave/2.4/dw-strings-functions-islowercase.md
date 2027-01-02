---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 114677e2126abd9c8c527a94e664cb6084919b3d44eab4e655df96678684212a
title: isLowerCase
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-strings-functions-islowercase.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-strings-functions-islowercase
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e4288ce843fd68cc88ded3b46745ae3a651aa1f461a2438b1979aad13c2d77f5
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
---

# isLowerCase

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isLowerCase(text: String): Boolean

Checks if the `text` contains only lowercase Unicode characters.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr></tbody></table>

### Example

This example shows how `isLowerCase` behaves with different inputs, including Unicode characters
outside the ASCII range.

#### Source

```DataWeave
%dw 2.0
import isLowerCase from dw::core::Strings
output application/json
---
{
 "a": isLowerCase(null),
 "b": isLowerCase(""),
 "c": isLowerCase(" "),
 "d": isLowerCase("abc"),
 "e": isLowerCase("aBC"),
 "f": isLowerCase("a c"),
 "g": isLowerCase("a1c"),
 "h": isLowerCase("a/c"),
 "i": isLowerCase("mulesöft"), // ö is lowercase Unicode
 "j": isLowerCase("mulesÖft") // Ö is uppercase Unicode
}
```

#### Output

```JSON
{
 "a": false,
 "b": false,
 "c": false,
 "d": true,
 "e": false,
 "f": false,
 "g": false,
 "h": false,
 "i": true,
 "j": false
}
```

## isLowerCase(text: Null): Boolean

Helper function that enables `isLowerCase` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
