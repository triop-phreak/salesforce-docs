---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 40df9eb3b9564e0eb6c2aa5b2e88ae6b25bc36196f7665d5531abd44ed1267d1
title: sqrt
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-sqrt.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-sqrt
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b5e8af3277d48b7d90660e6cc70bf8d598d8b8eace5fa78aa7778841fb0c8dc2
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

# sqrt

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## sqrt(Number): Number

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
[ 2.0, 5.0, 10.0 ]
```
