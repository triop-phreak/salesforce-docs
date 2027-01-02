---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a1892d9dea4879e4de5c8c3c915bc2abcce27e9e0804e4a0e6eea5fe98aea2e3
title: readLinesWith
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-binaries-functions-readlineswith.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-binaries-functions-readlineswith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aafe32d941f1287e237244eda052df2d686759c32cf381fa87249b2a86e1ab39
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

# readLinesWith

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## readLinesWith(content: Binary, charset: String): Array<String>

Splits the specified binary content into lines and returns the results in an array.

_Introduced in DataWeave version 2.2.0._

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
