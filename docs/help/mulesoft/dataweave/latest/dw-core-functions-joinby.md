---
product: DataWeave
version: 2.13
is-latest-version: true
---

# joinBy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## joinBy(@StreamCapable elements: Array<StringCoerceable>, separator: String): String

Merges an array into a single string value and uses the provided string as a separator between each
item in the list.

Note that `joinBy` performs the opposite task of `splitBy`.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>elements</code></p></td><td><p>The input array.</p></td></tr><tr><td><p><code>separator</code></p></td><td><p>A <code>String</code> used to join elements in the list.</p></td></tr></tbody></table>

### Example

This example joins the elements with a hyphen (`-`).

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ "hyphenate" : ["a","b","c"] joinBy "-" }
```

#### Output

```JSON
{ "hyphenate": "a-b-c" }
```

## joinBy(n: Null, separator: Any): Null

Helper function that enables `joinBy` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
