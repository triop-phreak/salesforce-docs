---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d704095492b1ba097b31485f7fc95e1b51dd9ebda39845bac4682fa1f6b945ed
title: substringAfter
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-strings-functions-substringafter.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-strings-functions-substringafter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a55311af1e0957715a4fec985a1feb78e0f868d52997d4f15991b08394421079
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

# substringAfter

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## substringAfter(text: String, separator: String): String

Gets the substring after the first occurrence of a separator. The separator is not returned.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>separator</code></p></td><td><p>String to search for.</p></td></tr></tbody></table>

### Example

This example shows how `substringAfter` behaves with different inputs and sizes.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a": substringAfter(null, "'"),
  "b": substringAfter("", "-"),
  "c": substringAfter("abc", "b"),
  "d": substringAfter("abcba", "b"),
  "e": substringAfter("abc", "d"),
  "f": substringAfter("abc", "")
}
```

#### Output

```JSON
{

  "a": null,
  "b": "",
  "c": "c",
  "d": "cba",
  "e": "",
  "f": "abc"
}
```

## substringAfter(text: Null, separator: String): Null

Helper function that enables `substringAfter` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
