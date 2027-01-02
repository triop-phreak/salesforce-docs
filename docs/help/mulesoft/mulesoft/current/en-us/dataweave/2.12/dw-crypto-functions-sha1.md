---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 004c93c4a5c9b8b5524b1f4450289bc1fd3ca8f5bd5510c92ac22bf67bc600ae
title: SHA1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-crypto-functions-sha1.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-crypto-functions-sha1
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5cfdd68870aa07246df1c66bee20430b247e0ed744d77525d42ede487c308595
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

# SHA1

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## SHA1(content: Binary): String

Computes the SHA1 hash and transforms the result into a hexadecimal, lowercase string.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>content</code></p></td><td><p>A binary input value to encrypt.</p></td></tr></tbody></table>

### Example

This example uses the SHA1 algorithm to encrypt a binary value.

#### Source

```DataWeave
%dw 2.0
import dw::Crypto
output application/json
---
{ "sha1" : Crypto::SHA1("dsasd" as Binary) }
```

#### Output

```JSON
{ "sha1": "2fa183839c954e6366c206367c9be5864e4f4a65" }
```
