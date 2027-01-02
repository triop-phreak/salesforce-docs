---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cd4dbebb9ea81f5d186b2dfad0d7e9a43a670ce97757fb8013c4592b3fa0d019
title: joinBy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-joinby.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-joinby
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d2691c51f15253a4d1aa5e8b00e6428217b611b76f8e388e627bde95740e475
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

# joinBy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## joinBy(Array<StringCoerceable>, String): String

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
