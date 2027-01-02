---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b20ce5d0bc8b256147534eadd34e55989a739f56294c94cb0d2ee79d6c29ee88
title: wrapIfMissing
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-strings-functions-wrapifmissing.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-strings-functions-wrapifmissing
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4cef2c6d31ec9a0783d6326e36ed161995a0195b86cc42d995f04277f930f5ce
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

# wrapIfMissing

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## wrapIfMissing(text: String, wrapper: String): String

Wraps `text` with `wrapper` if that `wrapper` is missing from the start or end of the given string.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>wrapper</code></p></td><td><p>The content used to wrap.</p></td></tr></tbody></table>

### Example

This example shows how `wrapIfMissing` behaves with different inputs and sizes.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
 {
   "a": wrapIfMissing(null, "'"),
   "b": wrapIfMissing("", "'"),
   "c": wrapIfMissing("ab", "x"),
   "d": wrapIfMissing("'ab'", "'"),
   "e": wrapIfMissing("/", '/'),
   "f": wrapIfMissing("a/b/c", '/'),
   "g": wrapIfMissing("/a/b/c", '/'),
   "h": wrapIfMissing("a/b/c/", '/')
 }
```

#### Output

```JSON
{
   "a": null,
   "b": "'",
   "c": "xabx",
   "d": "'ab'",
   "e": "/",
   "f": "/a/b/c/",
   "g": "/a/b/c/",
   "h": "/a/b/c/"
 }
```

## wrapIfMissing(text: Null, wrapper: String): Null

Helper function that enables `wrapIfMissing` to work with a `null` value.

_Introduced in DataWeave version 2.2.0._
