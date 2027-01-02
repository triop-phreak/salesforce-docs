---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d0349666c2c08dd0acd1645131aa3a35151b88a26b41dc0bc57481d97fc6c19b
title: random
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-random.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-random
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 70e4c13d22b8bb2cd8d5025c31494c067b4816b3e3e86526c538830a1dd1a009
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
