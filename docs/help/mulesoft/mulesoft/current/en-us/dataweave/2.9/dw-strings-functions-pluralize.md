---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 98003057ed433b9e1a1fa36ef5855b149c56ab25a476a19748b890d6a5969ceb
title: pluralize
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-strings-functions-pluralize.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-strings-functions-pluralize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e3505134a502f9f2143b908903e455889a1c2ea8f7b5ff0a0a9cbdb2f7c33188
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.9"
latest: false
---
---
product: DataWeave
version: 2.9
---

# pluralize

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## pluralize(text: String): String

Pluralizes a singular string.

If the input is already plural (for example, "boxes"), the output will match the input.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The string to pluralize.</p></td></tr></tbody></table>

### Example

This example pluralizes the input string "box" to return "boxes".

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
 { "pluralize" : pluralize("box") }
```

#### Output

```JSON
{ "pluralize" : "boxes" }
```

## pluralize(text: Null): Null

Helper function that enables `pluralize` to work with a `null` value.
