---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 13a176b233d09ca9124a5a3fc6636654d4eda671abd8d63cca23b09c6f2d4837
title: sqrt
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-core-functions-sqrt.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-core-functions-sqrt
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d48962def9ca8bd9870bf7d211a094247022cab098a6dd902d08c8f593d6d5ef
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

# sqrt

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## sqrt(number: Number): Number

Returns the square root of a number.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>number</code></p></td><td><p>The number to evaluate.</p></td></tr></tbody></table>

### Example

This example returns the square root of a number.

#### Source

```DataWeave
%dw 2.0
output application/json
---
[ sqrt(4), sqrt(25), sqrt(100) ]
```

#### Output

```JSON
[ 2, 5, 10 ]
```
