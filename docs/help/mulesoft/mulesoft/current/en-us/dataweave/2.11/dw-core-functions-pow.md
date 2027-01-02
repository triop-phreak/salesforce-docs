---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 333d2c20bd45ae25a9fe10c89190e4b9fd3103a4b5a74b8927265b7083ae8ddc
title: pow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-core-functions-pow.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-core-functions-pow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ce235270b32ce75acf92d7ebd5322977d1c992b9a96bfcb2aafca148b3da79b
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

# pow

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## pow(base: Number, power: Number): Number

Raises the value of a `base` number to the specified `power`.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>base</code></p></td><td><p>A number (<code>Number</code> type) that serves as the base.</p></td></tr><tr><td><p><code>power</code></p></td><td><p>A number (<code>Number</code> type) that serves as the power.</p></td></tr></tbody></table>

### Example

This example raises the value a `base` number to the specified `power`. Note that you can also use
the `pow(base,power)` notation (for example, `pow(2,3)` to return `8`).

#### Source

```DataWeave
%dw 2.0
output application/json
---
[ (2 pow 3), (3 pow 2), (7 pow 3) ]
```

#### Output

```JSON
[ 8, 9, 343 ]
```
