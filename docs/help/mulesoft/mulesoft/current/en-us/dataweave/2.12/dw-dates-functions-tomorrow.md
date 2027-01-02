---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 174a22408e984f0d6a79deff5f6fdfb052b5435d718bc1b3aa8313127faf01c1
title: tomorrow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-dates-functions-tomorrow.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-dates-functions-tomorrow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c2ec864d4d6098e4cadbc02e436c6ddb38db8efc046cd6e78792ebd736d4888
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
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
