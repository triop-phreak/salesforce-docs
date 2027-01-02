---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 123331ad51cd6d5bc2e9643be76a12d246f5f2032eeb2f43be3ffb31e7a6d1a9
title: random
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-core-functions-random.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-core-functions-random
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b9a7fa9a18282c4f6089a691bfbd0231114f83d99a7dfd37c220c8d05848fc52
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

# random

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## random(): Number

Returns a pseudo-random number greater than or equal to `0.0` and less than `1.0`.

### Example

This example generates a pseudo-random number and multiplies it by 1000.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ price: random() * 1000 }
```

#### Output

```JSON
{ "price": 65.02770292248383 }
```
