---
product: DataWeave
version: 2.13
is-latest-version: true
---

# isWhitespace

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isWhitespace(text: String): Boolean

Checks if the `text` contains only whitespace.

_Introduced in DataWeave version 2.2.0._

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

## isWhitespace(text: Null): Boolean

Helper function that enables `isWhitespace` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
