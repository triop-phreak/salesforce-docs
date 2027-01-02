---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 037931baa0b4a0a57df60088f9363288c400785077f0d3e5ae773d41a58b072c
title: upper
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-core-functions-upper.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-core-functions-upper
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dd0b34dce05fe06ddd1ce7cfbee55d0bd7431c89d31f21603e4011f7537153e3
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

# upper

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## upper(text: String): String

Returns the provided string in uppercase characters.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The string to convert to uppercase.</p></td></tr></tbody></table>

### Example

This example converts lowercase characters to uppercase.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ "name" : upper("mulesoft") }
```

#### Output

```JSON
{ "name": "MULESOFT" }
```

## upper(value: Null): Null

Helper function that enables `upper` to work with a `null` value.
