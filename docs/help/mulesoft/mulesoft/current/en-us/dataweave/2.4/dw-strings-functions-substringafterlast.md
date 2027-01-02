---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da4375cd5d9c87579fdc69794e4e979f4a1d8c89cb58b5f35421fef046df15b8
title: substringAfterLast
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-strings-functions-substringafterlast.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-strings-functions-substringafterlast
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3b5de5eb834b0da0e35eaebf8eadf8d1b11473f31a6b5c56e2d02d4e28d06d73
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

# substringAfterLast

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## substringAfterLast(text: String, separator: String): String

Gets the substring after the last occurrence of a separator. The separator is not returned.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>separator</code></p></td><td><p>String to search for.</p></td></tr></tbody></table>

### Example

This example shows how `substringAfterLast` behaves with different inputs and sizes.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a": substringAfterLast(null, "'"),
  "b": substringAfterLast("", "-"),
  "c": substringAfterLast("abc", "b"),
  "d": substringAfterLast("abcba", "b"),
  "e": substringAfterLast("abc", "d"),
  "f": substringAfterLast("abc", "")
}
```

#### Output

```JSON
{
 "a": null,
 "b": "",
 "c": "c",
 "d": "a",
 "e": "",
 "f": null
}
```

## substringAfterLast(text: Null, separator: String): Null

Helper function that enables `substringAfterLast` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
