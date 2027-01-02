---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb94edfe600f91db7f4a3a851ead3510b6572dc8bacc079f93fb19e58965517e
title: randomInt
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-randomint.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-randomint
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8d6b79e3012bee11b34b8dc90175772c8f11509986a5fc603e60feafaabc8eb7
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

# randomInt

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## randomInt(Number): Number

Returns a pseudo-random whole number from `0` to the specified number (exclusive).

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>upperBound</code></p></td><td><p>A number that sets the upper bound of the random number.</p></td></tr></tbody></table>

### Example

This example returns an integer from 0 to 1000 (exclusive).

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ price: randomInt(1000) }
```

#### Output

```JSON
{ "price": 442.0 }
```
