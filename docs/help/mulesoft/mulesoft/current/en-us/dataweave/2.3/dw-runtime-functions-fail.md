---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c803541a8059a10e51acdb16103c187b26f6c7c18504a193bd41f0ef39791b0d
title: fail
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-runtime-functions-fail.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-runtime-functions-fail
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 57d528c25e45c93311a815545d22c8bc1cf3bc5eed0257ea35c61c96a7a1598d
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

# fail

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## fail(String): Nothing

Throws an exception with the specified message.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>message</code></p></td><td><p>An error message (<code>String</code>).</p></td></tr></tbody></table>

### Example

This example returns a failure message `Data was empty` because the expression
`(sizeOf(myVar) <= 0)` is `true`. A shortened version of the error message is shown in the Output
section below.

#### Source

```DataWeave
%dw 2.0
import * from dw::Runtime
var result = []
output application/json
---
if(sizeOf(result) <= 0) fail('Data was empty') else result
```

#### Output

```TXT
ERROR 2018-07-29 11:47:44,983 ...
*********************************
Message               : "Data was empty
...
```
