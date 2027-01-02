---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d15e0f7daf311f883697f8ff367cf70825d06c77c1a18ba3febd89bf35e84c71
title: uuid
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-core-functions-uuid.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-core-functions-uuid
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0de46f034ffb58ad0d2b0ed9fdfb08afe86eefa43856cb3172e985306803f676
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
