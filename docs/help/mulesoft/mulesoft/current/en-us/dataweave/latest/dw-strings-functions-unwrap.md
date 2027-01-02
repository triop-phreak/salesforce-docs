---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 76fe273f07a36c2af85297518ad5d7129b9778bc177bdd263e05cbaa2355b90f
title: unwrap
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-strings-functions-unwrap.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-strings-functions-unwrap
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 79df594e746cec43db8f0e826a0e57cb96b0259e5d6526af72d68ef4de38d123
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

# unwrap

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## unwrap(text: String, wrapper: String): String

Unwraps a given `text` from a `wrapper` text.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>wrapper</code></p></td><td><p>The text used to unwrap.</p></td></tr></tbody></table>

### Example

This example shows how `unwrap` behaves with different inputs and sizes.

#### Source

```DataWeave
%dw 2.0
import unwrap from dw::core::Strings
output application/json
---
{
  "a": unwrap(null, ""),
  "b": unwrap(null, '\0'),
  "c": unwrap("'abc'", "'"),
  "d": unwrap("AABabcBAA", 'A'),
  "e": unwrap("A", '#'),
  "f": unwrap("#A", '#'),
  "g": unwrap("A#", '#')
}
```

#### Output

```JSON
{
   "a": null,
   "b": null,
   "c": "abc",
   "d": "ABabcBA",
   "e": "A",
   "f": "#A",
   "g": "A#"
 }
```

## unwrap(text: Null, wrapper: String): Null

Helper function that enables `unwrap` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
