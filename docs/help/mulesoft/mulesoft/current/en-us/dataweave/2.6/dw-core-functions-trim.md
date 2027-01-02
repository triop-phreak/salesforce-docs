---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6682c130a7cdc63e24b78f6e3c986488a8db0411e398c5c1b1690295442981fd
title: trim
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-core-functions-trim.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-core-functions-trim
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6f15e70ad0fc63b77dae0a84e57f9a9138ad4ce4f3c61f91a663b2661a92c266
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
---
product: DataWeave
version: 2.6
---

# trim

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## trim(text: String): String

Removes any blank spaces from the beginning and end of a string.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The string from which to remove any blank spaces.</p></td></tr></tbody></table>

### Example

This example trims a string. Notice that it does not remove any spaces from the middle of the
string, only the beginning and end.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ "trim": trim("   my really long  text     ") }
```

#### Output

```JSON
{ "trim": "my really long  text" }
```

### Example

This example shows how `trim` handles a variety strings and how it handles a null value.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{
  "null": trim(null),
  "empty": trim(""),
  "blank": trim("     "),
  "noBlankSpaces": trim("abc"),
  "withSpaces": trim("    abc    ")
}
```

#### Output

```JSON
{
  "null": null,
  "empty": "",
  "blank": "",
  "noBlankSpaces": "abc",
  "withSpaces": "abc"
}
```

## trim(value: Null): Null

Helper function that enables `trim` to work with a `null` value.
