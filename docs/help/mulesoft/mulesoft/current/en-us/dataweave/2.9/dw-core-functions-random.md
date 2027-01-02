---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bd37f34925e9007249206cf402f252f6963ebc3ccc74dfa43f4b00936e1d2ba6
title: random
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-core-functions-random.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-core-functions-random
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 24d1b2e5d9f5d71cb0deac8325d15a21f28a14598a0291c03e7fd0a8bb887046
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
