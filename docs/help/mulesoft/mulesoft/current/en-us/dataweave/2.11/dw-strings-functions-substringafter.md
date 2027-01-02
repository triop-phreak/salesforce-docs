---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 36674b3f5f66427f38b840da186e90cacc960b54359612a66866df653cfa8938
title: substringAfter
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-strings-functions-substringafter.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-strings-functions-substringafter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 49955b6daee91516e4c1ee95e9ddd18a69433d71479e9150f6ac5db22424e75d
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
