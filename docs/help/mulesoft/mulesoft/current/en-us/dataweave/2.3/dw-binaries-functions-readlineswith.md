---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f6635eddfa2dcbdeee3586ec507911b8eb1cd811e49d1d0090b59a053c89cb6d
title: readLinesWith
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-binaries-functions-readlineswith.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-binaries-functions-readlineswith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1453d22a5542fe9749ed286474744558eb800a21eafbb0b2816c77b394a9a14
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

# readLinesWith

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## readLinesWith(Binary, String): Array<String>

Splits the specified binary content into lines and returns the results in an array.

_Introduced in DataWeave 2.2.0. Supported by Mule 4.2 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>content</code></p></td><td><p>Binary data to read and split.</p></td></tr><tr><td><p><code>charset</code></p></td><td><p>String representing the encoding to read.</p></td></tr></tbody></table>

### Example

This example transforms binary content, which is separated into new lines (`\n`), in a
comma-separated array.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Binaries
var content = read("Line 1\nLine 2\nLine 3\nLine 4\nLine 5\n", "application/octet-stream")
output application/json
---
{
   lines : (content readLinesWith "UTF-8"),
   showType: typeOf(content)
}
```

#### Output

```JSON
{
   "lines": [ "Line 1", "Line 2", "Line 3", "Line 4", "Line 5" ],
   "showType": "Binary"
}
```
