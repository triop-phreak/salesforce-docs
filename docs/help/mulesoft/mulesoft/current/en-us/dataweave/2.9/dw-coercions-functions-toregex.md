---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 975a4d7c0d23ec2ad8bf48482aaa0846c856391fb233037981076cd0919f6c79
title: toRegex
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-coercions-functions-toregex.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-coercions-functions-toregex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9883fba7daf67df0f333c957849973b17b2a2afc3d5ef6061ccd710ca5af695c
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

# toRegex

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## toRegex(str: String): Regex

Transforms a `String` value into a `Regex` value.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>str</code></p></td><td><p>The <code>String</code> value to transform into a <code>Regex</code> value.</p></td></tr></tbody></table>

### Example

This example shows how `toRegex` behaves with different inputs. It produces output in the
`application/dw` format.

#### Source

```DataWeave
%dw 2.0
import * from dw::util::Coercions
output application/dw
---
{
  toRegexEx1: toRegex("a-Z"),
  toRegexEx2: toRegex("0-9+")
}
```

#### Output

```DataWeave
{
  toRegexEx1: /a-Z/,
  toRegexEx2: /0-9+/
}
```
