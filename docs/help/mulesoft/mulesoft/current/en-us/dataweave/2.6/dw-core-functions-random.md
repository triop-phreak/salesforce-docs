---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a4cb4ee8c5940b0aefc579c0fe9b72c949bd64318a7097c9cdf7cfb40d16d1bd
title: random
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-core-functions-random.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-core-functions-random
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bed921f34ec3c49d8c4235b0fe862ca33824612263df96f78a7db4ce8c90995d
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
---
product: DataWeave
version: 2.6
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
