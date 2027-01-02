---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5fcf80ff3d8a54c86d74fac6bb0a4ee9d8b1bb720e0d49caaf71c4d885fab1a7
title: toLocalDateTimeOrNull
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-coercions-functions-tolocaldatetimeornull.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-coercions-functions-tolocaldatetimeornull
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 447693530ddf49a787bdbdbbaeaa44bf7ddefed86bf08a7d29060414d557633e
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

# toLocalDateTimeOrNull

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## toLocalDateTimeOrNull(str: String, formatters: Array<Formatter>): LocalDateTime | Null

Transforms a `String` value into a `LocalDateTime` value using the first `Formatter` that matches
with the given value to transform.

If none of the `Formatter` matches with the given value, the function returns a `null` value.

_Introduced in DataWeave version 2.5.0._

### Parameters

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><p><code>str</code></p></td><td><p>String</p></td><td><p>The <code>String</code> value to transform into a <code>LocalDateTime</code> value.</p></td></tr><tr><td><p><code>formatters</code></p></td><td><p>Array&lt;Formatter&gt;</p></td><td><p>The <code>array</code> of formatting to use on the <code>LocalDateTime</code> value.</p></td></tr></tbody></table>

### Example

This example shows how `toLocalDateTimeOrNull` behaves with different inputs. It produces output in
the `application/dw` format.

#### Source

```DataWeave
%dw 2.0
import * from dw::util::Coercions
output application/dw
---
{
  a: toLocalDateTimeOrNull("2003-10-01 23:57:59", [{format: "uuuu/MM/dd HH:mm:ss"}, {format: "uuuu-MM-dd HH:mm:ss"}]),
  b: toLocalDateTimeOrNull("2003-10-01 23:57:59", [{format: "uuuu/MM/dd HH:mm:ss"}])
}
```

#### Output

```DataWeave
{
  a: |2003-10-01T23:57:59| as LocalDateTime {format: "uuuu-MM-dd HH:mm:ss"},
  b: null
}
```
