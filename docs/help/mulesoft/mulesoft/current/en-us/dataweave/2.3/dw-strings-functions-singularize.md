---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f0306923f0e776f307782b6a0dbd32844071c390d2192364f7da06928f3cf00a
title: singularize
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-strings-functions-singularize.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-strings-functions-singularize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 90492dbcd584de44eae2454daf00e205e9e23dc502aabaa62cf0207826ecb7f1
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
---
product: DataWeave
version: 2.3
---

# singularize

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## singularize(String): String

Converts a plural string to its singular form.

If the input is already singular (for example, "box"), the output will match the input.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The string to convert to singular form.</p></td></tr></tbody></table>

### Example

This example converts the input string "boxes" to return "box".

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{ "singularize" : singularize("boxes") }
```

#### Output

```JSON
{ "singularize" : "box" }
```

## singularize(Null): Null

Helper function that enables `singularize` to work with a `null` value.
