---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d42d85b8e590f142fba6fe492db5df4630718ce953ec4e959c6b4e6c8ab4e77e
title: toDateOrNull
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-coercions-functions-todateornull.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-coercions-functions-todateornull
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 978f123e6bb4d4ab1eebfa88adbb73cbd9da1da3046cf9c6e8e736ea3cbfc08b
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

# toDateOrNull

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## toDateOrNull(str: String, formatters: Array<Formatter>): Date | Null

Transforms a `String` value into a `Date` value using the first `Formatter` that matches with the
given value to transform.

If none of the `Formatter` matches with the given value, the function returns a `null` value.

_Introduced in DataWeave version 2.5.0._

### Parameters

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><p><code>str</code></p></td><td><p>String</p></td><td><p>The <code>String</code> value to transform into a <code>Date</code> value.</p></td></tr><tr><td><p><code>formatters</code></p></td><td><p>Array&lt;Formatter&gt;</p></td><td><p>The <code>array</code> of formatting to use on the <code>Date</code> value.</p></td></tr></tbody></table>

### Example

This example shows how `toDateOrNull` behaves with different inputs. It produces output in the
`application/dw` format.

#### Source

```DataWeave
%dw 2.0
import * from dw::util::Coercions
output application/dw
---
{
  a: toDateOrNull("2023-28-03", [{format: "yyyy/MM/dd"}, {format: "yyyy-dd-MM", locale: "en_US"}]),
  b: toDateOrNull("2023-28-03", [{format: "yyyy/MM/dd"}])
}
```

#### Output

```DataWeave
{
  a: |2023-03-28| as Date {format: "yyyy-dd-MM", locale: "en_US"},
  b: null
}
```
