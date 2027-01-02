---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 36c3b2e34d85318305d9073119a8af02402eb434524e402546b145fc908811a0
title: substringBefore
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-strings-functions-substringbefore.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-strings-functions-substringbefore
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7fecaade5e668ba76f8db6832b6a14b81262725fdaeb4791751e7f5787471351
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
---

# substringBefore

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## substringBefore(text: String, separator: String): String

Gets the substring before the first occurrence of a separator. The separator is not returned.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>separator</code></p></td><td><p>String to search for.</p></td></tr></tbody></table>

### Example

This example shows how `substringBefore` behaves with different inputs and sizes.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a": substringBefore(null, "'"),
  "b": substringBefore("", "-"),
  "c": substringBefore("abc", "b"),
  "d": substringBefore("abc", "c"),
  "e": substringBefore("abc", "d"),
  "f": substringBefore("abc", "")
}
```

#### Output

```JSON
{
  "a": null,
  "b": "",
  "c": "a",
  "d": "ab",
  "e": "",
  "f": ""
}
```

## substringBefore(text: Null, separator: String): Null

Helper function that enables `substringBefore` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
