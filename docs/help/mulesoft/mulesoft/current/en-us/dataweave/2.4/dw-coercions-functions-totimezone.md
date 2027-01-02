---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 539f06ff1ac180b7e0d5ae13f7b1580f7a6e9cabb289d159915a4cddb4b65ab7
title: toTimeZone
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-coercions-functions-totimezone.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-coercions-functions-totimezone
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1815a772fef911ca12dcabddef4747a7d33918362bcbd8a1e366fe59ee0b64be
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

# toTimeZone

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## toTimeZone(str: String): TimeZone

Transform a `String` value into a `TimeZone` value.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>str</code></p></td><td><p>The <code>String</code> value to transform into a <code>TimeZone</code> value.</p></td></tr></tbody></table>

### Example

This example shows how `toTimeZone` behaves with different inputs. It produces output in the
`application/dw` format.

#### Source

```DataWeave
%dw 2.0
import * from dw::util::Coercions
output application/dw
---
{
   toTimeZoneOffset: toTimeZone("-03:00"),
   toTimeZoneAbbreviation: toTimeZone("Z"),
   toTimeZoneName: toTimeZone("America/Argentina/Buenos_Aires")
}
```

#### Output

```DataWeave
{
  toTimeZoneOffset: |-03:00|,
  toTimeZoneAbbreviation: |Z|,
  toTimeZoneName: |America/Argentina/Buenos_Aires|
}
```
