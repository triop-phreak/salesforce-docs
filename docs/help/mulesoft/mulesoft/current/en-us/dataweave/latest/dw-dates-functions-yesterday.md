---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e42ba72b0db52a177c206fe4d41da592b170d96678e3727534317172b60c9df3
title: yesterday
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-dates-functions-yesterday.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-dates-functions-yesterday
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 55508f0aa32a7854323c0aca5cdb1ac383046b3845e8dbb19a440c2e1978eb3e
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

# yesterday

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## yesterday(): Date

Returns the date for yesterday as a `Date` type.

_Introduced in DataWeave version 2.4.0._

### Example

This example shows the output of `yesterday` function.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
yesterday()
```

#### Output

```Json
"2021-05-14"
```
