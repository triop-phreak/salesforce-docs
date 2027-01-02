---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8eec55b2e5e49ed5d2ee033eeefc873a5ae0ce7107809a7796218d6c02aeca40
title: upper
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-upper.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-upper
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f4941ce8de7c0eeda987d724dc9b0529b3dc07b65d29e55db3a7903ec873d924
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

# upper

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## upper(String): String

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

## upper(Null): Null

Helper function that enables `upper` to work with a `null` value.
