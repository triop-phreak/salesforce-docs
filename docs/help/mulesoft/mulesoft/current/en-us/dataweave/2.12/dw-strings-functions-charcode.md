---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 83df6ab687c68a63520c374a1ad58cfb2da9367610f1c91b78406242e7a0e2e8
title: charCode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-strings-functions-charcode.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-strings-functions-charcode
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c26444b668208768ae381d04b550143c6082bcfaa44976ced381c02dbad45057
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

# charCode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## charCode(text: String): Number

Returns the Unicode for the first character in an input string.

For an empty string, the function fails and returns `Unexpected empty string`.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr></tbody></table>

### Example

This example returns Unicode for the "M" in "Mule".

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "charCode" : charCode("Mule")
}
```

#### Output

```XML
{ "charCode" : 77 }
```

## charCode(text: Null): Null

Helper function that enables `charCode` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
