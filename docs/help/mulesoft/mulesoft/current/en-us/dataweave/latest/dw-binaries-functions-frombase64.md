---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3eb9fd87132fb9700cfc438b995a1ef12a7f4932a9e3b99a3b285029e1125b34
title: fromBase64
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-binaries-functions-frombase64.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-binaries-functions-frombase64
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4eed96a5b76f01ba569449720762797a9d4ddd261351207313048a78a916132f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
---

# fromBase64

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## fromBase64(base64String: String): Binary

Transforms a Base64 string into a binary value.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>base64String</code></p></td><td><p>The Base64 string to transform.</p></td></tr></tbody></table>

### Example

This example takes a Base64 encoded string and transforms it into a binary value. This example
assumes that the `payload` contains the Base64 string generated from an image in example
[toBase64](https://docs.mulesoft.com/dataweave/latest/dw-binaries-functions-tobase64#toBase64-example). The output of this function is a binary
value that represents the image generated in example
[toBase64](https://docs.mulesoft.com/dataweave/latest/dw-binaries-functions-tobase64).

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Binaries
output application/octet-stream
---
fromBase64(payload)
```
