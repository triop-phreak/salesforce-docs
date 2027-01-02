---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 37d44f4b6063051ed3b1b6077457345ce99e514a573a954ac9b5ba5589ec99a7
title: floor
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-core-functions-floor.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-core-functions-floor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1485331c457e5491039e6b92faf4702d7469fd03a5bbadb0add4dfb3bdabb260
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
---

# floor

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## floor(number: Number): Number

Rounds a number down to the nearest whole number.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>number</code></p></td><td><p>The number to evaluate.</p></td></tr></tbody></table>

### Example

This example rounds numbers down to the nearest whole numbers. Notice that `1.5` rounds down to `1`.

#### Source

```DataWeave
%dw 2.0
output application/json
---
[ floor(1.5), floor(2.2), floor(3) ]
```

#### Output

```JSON
[ 1, 2, 3]
```
