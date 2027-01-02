---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bac34c9a90247837ea32f5a31afab158c7a677822d4ddaf4ac2cab100498586e
title: isLowerCase
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-strings-functions-islowercase.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-strings-functions-islowercase
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 29d95f478a32b9cb2b56a6e328da86df90ce10719efa499391fd25eb83f5b193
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
  "c": isLowerCase("  "),
  "d": isLowerCase("abc"),
  "e": isLowerCase("aBC"),
  "f": isLowerCase("a c"),
  "g": isLowerCase("a1c"),
  "h": isLowerCase("a/c"),
  "i": isLowerCase("mulesöft"),
  "j": isLowerCase("mulesÖft")
}
```

#### Output

```JSON
{
  "a": false,
  "b": false,
  "c": false,
  "d": false,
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
