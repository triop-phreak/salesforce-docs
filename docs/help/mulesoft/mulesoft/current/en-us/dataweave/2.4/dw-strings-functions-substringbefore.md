---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5c39f82c1a1e73d713dd00b6382995ea44a58799010a877c77b71fab60a0fceb
title: substringBefore
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-strings-functions-substringbefore.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-strings-functions-substringbefore
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6310673825e62c4c195df4f20081cb559f50adb91b282a2aace3bf42cfcab64a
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
