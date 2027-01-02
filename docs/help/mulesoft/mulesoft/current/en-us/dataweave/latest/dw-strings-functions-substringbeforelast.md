---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 34d511d586a86b68ede9342c4627966cd8b745f729de0c5ce9ee117f726f4dc1
title: substringBeforeLast
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-strings-functions-substringbeforelast.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-strings-functions-substringbeforelast
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2df1c40b3dbb386075df42b51774d479975eff9a83d25d84267a423b7e194c5d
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

# substringBeforeLast

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## substringBeforeLast(text: String, separator: String): String

Gets the substring before the last occurrence of a separator. The separator is not returned.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>separator</code></p></td><td><p>String to search for.</p></td></tr></tbody></table>

### Example

This example shows how `substringBeforeLast` behaves with different inputs and sizes.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a": substringBeforeLast(null, "'"),
  "b": substringBeforeLast("", "-"),
  "c": substringBeforeLast("abc", "b"),
  "d": substringBeforeLast("abcba", "b"),
  "e": substringBeforeLast("abc", "d"),
  "f": substringBeforeLast("abc", "")
}
```

#### Output

```JSON
{
  "a": null,
  "b": "",
  "c": "a",
  "d": "abc",
  "e": "",
  "f": "ab"
}
```

## substringBeforeLast(text: Null, separator: String): Null

Helper function that enables `substringBeforeLast` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
