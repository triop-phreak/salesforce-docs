---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0138425c9320b35c3ac8b67d4a88205739f5a6f749284365449b7de9b42add3a
title: charCodeAt
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-strings-functions-charcodeat.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-strings-functions-charcodeat
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3b1940717891aaddae0a3b1b396ed4fd77f019b2cfb05714cea23ca078b6354e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
---
product: DataWeave
version: 2.3
---

# charCodeAt

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## charCodeAt(String, Number): Number

Returns the Unicode for a character at the specified index.

This function fails if the index is invalid.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>content</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>position</code></p></td><td><p>The index (a <code>Number</code> type) of a character in the string (as a string array). Note that the index of the first character is <code>0</code>.</p></td></tr></tbody></table>

### Example

This example returns Unicode for the "u" at index `1` in "MuleSoft".

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "charCodeAt" : charCodeAt("MuleSoft", 1)
}
```

#### Output

```JSON
{ "charCodeAt": 117 }
```
