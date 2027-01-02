---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ab21e471a499fd5991cd210efb154db7d000f3baba0de9cadecabf6d88302963
title: fromBase64
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-binaries-functions-frombase64.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-binaries-functions-frombase64
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5dce1cd3b37e78fd7f89617bc7c4a7eb9222ef5b5c995576328c740f2b1ba742
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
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
[toBase64](https://docs.mulesoft.com/dataweave/2.4/dw-binaries-functions-tobase64#toBase64-example).

#### Source

```DataWeave
%dw 2.0

import fromBase64 from dw::core::Binaries
output application/octet-stream
---
fromBase64(payload)
```
