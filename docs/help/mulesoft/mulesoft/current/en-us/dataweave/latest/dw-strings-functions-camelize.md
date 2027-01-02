---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 40735b882c02f6cdf15e42592fcca69505618163d68237d5bfee1a778f56a881
title: camelize
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-strings-functions-camelize.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-strings-functions-camelize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b9be7f9c0e4fc06a0b5f57b013174e490b43c204e5bc6d34a7a6130252530dd5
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

# camelize

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## camelize(text: String): String

Returns a string in camel case based on underscores in the string.

All underscores are deleted, including any underscores at the beginning of the string.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The string to convert to camel case.</p></td></tr></tbody></table>

### Example

This example converts a string that contains underscores to camel case.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{
  "a" : camelize("customer_first_name"),
  "b" : camelize("_name_starts_with_underscore")
}
```

#### Output

```JSON
{
   "a": "customerFirstName",
   "b": "nameStartsWithUnderscore"
 }
```

## camelize(text: Null): Null

Helper function that enables `camelize` to work with a `null` value.
