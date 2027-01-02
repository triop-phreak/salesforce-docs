---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 16b681368574233fa2a4324a373de0fefaa3eafd2dddbaaa3d6d063383d69c80
title: collapse
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-strings-functions-collapse.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-strings-functions-collapse
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8309268354940fdd400288774804f31e5ffa268f44757187a41677d5595cb22b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
---

# collapse

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## collapse(text: String): Array<String>

Collapses the string into substrings of equal characters.

Each substring contains a single character or identical characters that are adjacent to one another
in the input string. Empty spaces are treated as characters.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The string to collapse.</p></td></tr></tbody></table>

### Example

This example shows how the function collapses characters. Notice that the empty space (" ") is
treated as a character.

#### Source

```DataWeave
%dw 2.0
import collapse from dw::core::Strings
output application/json
---
collapse("a  b babb a")
```

#### Output

```Json
["a", "  ", "b", " ", "b", "a", "bb", " ", "a"]
```

## collapse(text: Null): Null

Helper function that enables `collapse` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
