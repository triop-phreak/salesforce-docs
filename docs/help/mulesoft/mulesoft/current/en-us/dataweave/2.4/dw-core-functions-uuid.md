---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e5d815c60896687411a1a4b400b41cd86740f9557679c849687349ae34204c8c
title: uuid
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-core-functions-uuid.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-core-functions-uuid
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2be00757e83ebddcbc3139883c41fa378322200199e79bab86faade3c7052a81
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
---

# uuid

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## uuid(): String

Returns a v4 UUID using random numbers as the source.

### Example

This example generates a random v4 UUID.

#### Source

```DataWeave
%dw 2.0
output application/json
---
uuid()
```

#### Output

```JSON
"7cc64d24-f2ad-4d43-8893-fa24a0789a99"
```
