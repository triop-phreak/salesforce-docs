---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9161bc05585cd8f117086c3c069b9b5636c5a635481e05defa95e7e13456402b
title: upper
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-core-functions-upper.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-core-functions-upper
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8e75059c02bd10305bf7c35fdc3f43a9a2c7d927e5e8642861ddeca0e586c06c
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
