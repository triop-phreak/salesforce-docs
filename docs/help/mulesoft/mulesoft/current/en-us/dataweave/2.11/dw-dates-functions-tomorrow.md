---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 46b3fc2311b0537cc88e6a5409d2b9b3fbdbd47c10d342f7f1f188b2b1c28ab3
title: tomorrow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-dates-functions-tomorrow.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-dates-functions-tomorrow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 016491f9c2e7c421f0d95a85a31e2ba3d929fa64dca6a476145eb9072a848fe2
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
