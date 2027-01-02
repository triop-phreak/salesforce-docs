---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 24714f3963b171da4f477b0b42d2671e6d73407602b83561088328725a6e5a03
title: joinBy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-core-functions-joinby.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-core-functions-joinby
source_site: docs.mulesoft.com
content_type: documentation
content_hash: afc9315d03a9291e453238a25740ee841fee4262636f797002b58d4b661e00c4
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

# joinBy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## joinBy(@StreamCapable elements: Array<StringCoerceable>, separator: String): String

Merges an array into a single string value and uses the provided string as a separator between each
item in the list.

Note that `joinBy` performs the opposite task of `splitBy`.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>elements</code></p></td><td><p>The input array.</p></td></tr><tr><td><p><code>separator</code></p></td><td><p>A <code>String</code> used to join elements in the list.</p></td></tr></tbody></table>

### Example

This example joins the elements with a hyphen (`-`).

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ "hyphenate" : ["a","b","c"] joinBy "-" }
```

#### Output

```JSON
{ "hyphenate": "a-b-c" }
```

## joinBy(n: Null, separator: Any): Null

Helper function that enables `joinBy` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
