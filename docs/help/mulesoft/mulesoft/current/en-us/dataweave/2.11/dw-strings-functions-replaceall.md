---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 473d59cf80a3c6f4ab4e59e3eaf8281e565efe197ee57db62c68940bb47b64bc
title: replaceAll
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-strings-functions-replaceall.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-strings-functions-replaceall
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9483f33f6dc05bbfc21134583fd3c02a265ec215740e62484fbc15448cdc25c8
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

# replaceAll

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## replaceAll(text: String, target: String, replacement: String): String

Replaces all substrings that match a literal search string with a specified replacement string.

Replacement proceeds from the beginning of the string to the end. For example, the result of
replacing `"aa"` with `"b"` in the string\` `"aaa"` is `"ba"`, rather than `"ab"`.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The string to search.</p></td></tr><tr><td><p><code>target</code></p></td><td><p>The string to find and replace in <code>text</code>.</p></td></tr><tr><td><p><code>replacement</code></p></td><td><p>The replacement string.</p></td></tr></tbody></table>

### Example

This example shows how `replaceAll` behaves with different inputs.

#### Source

```DataWeave
import * from dw::core::Strings
output application/json
---
{
    a: replaceAll("Mariano", "a" , "A"),
    b: replaceAll("AAAA", "AAA" , "B"),
    c: replaceAll(null, "aria" , "A"),
    d: replaceAll("Mariano", "j" , "Test"),
}
```

#### Output

```Json
{
   "a": "MAriAno",
   "b": "BA",
   "c": null,
   "d": "Mariano"
 }
```

## replaceAll(text: Null, oldValue: String, newValue: String): Null

Helper function that enables `replaceAll` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
