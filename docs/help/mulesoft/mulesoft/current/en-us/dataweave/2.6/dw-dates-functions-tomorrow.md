---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d764bf0fa897f5d91852854f4f8057f34bd546ede259923ff91385c161c15625
title: tomorrow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-dates-functions-tomorrow.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-dates-functions-tomorrow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2a47516f3a51d0bad39c773432f92d2d39f117bf8e2b19e48918959a12d3bc4a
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

# tomorrow

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## tomorrow(): Date

Returns the date for tomorrow as a `Date` type.

_Introduced in DataWeave version 2.4.0._

### Example

This example shows the output of `tomorrow` function.

#### Source

```DataWeave
%dw 2.0
import tomorrow from dw::core::Dates
output application/json
---
tomorrow()
```

#### Output

```Json
"2021-05-16"
```
