---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5ebd3f1725215cd39538855be9a74f5f4d2fd0d3a212b4fa43f99d02becfd57f
title: tomorrow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-dates-functions-tomorrow.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-dates-functions-tomorrow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6026e4eec26aee5992cfca11709eac7151eccf80f3ca7a41ef63d81143c57a68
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
