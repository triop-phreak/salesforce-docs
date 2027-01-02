---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f56c034560d224a8c24f74a54c5cafb61dbc852bcc6cd6744ba1fbc01a77148
title: isDecimal
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-core-functions-isdecimal.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-core-functions-isdecimal
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7559c6dbf55b25645dce83f3bee737c72c25dd8f42330b36e3ff8466aa9ef6cd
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

# isDecimal

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isDecimal(number: Number): Boolean

Returns `true` if the given number contains a decimal, `false` if not.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>number</code></p></td><td><p>The number to evaluate.</p></td></tr></tbody></table>

### Example

This example indicates whether a number has a decimal. Note that numbers within strings get coerced
to numbers.

#### Source

```DataWeave
%dw 2.0
output application/json
---
[ isDecimal(1.1), isDecimal(1), isDecimal("1.1") ]
```

#### Output

```JSON
[ true, false, true ]
```
