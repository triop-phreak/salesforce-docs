---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e017213f9b6492e5df0525eafeda84ffde6002d07aa59200e715e8339f0fee3
title: tomorrow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-dates-functions-tomorrow.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-dates-functions-tomorrow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c67c019b44c3a14527a68ad24d9db29a6623876981abb69b583f79791bbf0fc1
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
