---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f8f65537d1026989957fff282fefbc259663edcad2741a14cd2cc04ec8c180cb
title: yesterday
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-dates-functions-yesterday.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-dates-functions-yesterday
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a98ef09695c0aa1728c4d5be8bb5326c85cd4109b7a83792d670ceb9be39ea2d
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
