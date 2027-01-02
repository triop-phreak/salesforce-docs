---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cce6bfa732839db4cc2d4d2b2a6301560f26bb9147470869a798905ce57129eb
title: HMACWith
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-crypto-functions-hmacwith.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-crypto-functions-hmacwith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a795b403f869e9d62cb7a27c9adc5c8758ed138aec97f2a9bfd98faa77f18c4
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

# HMACWith

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## HMACWith(secret: Binary, content: Binary, @Since(version = "2.2.0") algorithm: String = "HmacSHA1"): String

Computes an HMAC hash (with a secret cryptographic key) on input content, then transforms the result
into a lowercase, hexadecimal string.

See also, `HMACBinary`.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>secret</code></p></td><td><p>The secret cryptographic key (a binary value) used when encrypting the <code>content</code>.</p></td></tr><tr><td><p><code>content</code></p></td><td><p>The binary input value.</p></td></tr><tr><td><p><code>algorithm</code></p></td><td><p>(<em>Introduced in DataWeave 2.2.0. Supported by Mule 4.2 and later.</em>) The hashing algorithm. By default, <code>HmacSHA1</code> is used. Other valid values are <code>HmacSHA256</code> and <code>HmacSHA512</code>.</p></td></tr></tbody></table>

### Example

This example uses HMAC with a secret value to encrypt the input content using the `HmacSHA256`
algorithm.

#### Source

```DataWeave
%dw 2.0
import dw::Crypto
output application/json
---
{ "HMACWith" : Crypto::HMACWith("secret_key" as Binary, "Some value to hash" as Binary, "HmacSHA256") }
```

#### Output

```JSON
{ "HMACWith": "b51b4fe8c4e37304605753272b5b4321f9644a9b09cb1179d7016c25041d1747" }
```
