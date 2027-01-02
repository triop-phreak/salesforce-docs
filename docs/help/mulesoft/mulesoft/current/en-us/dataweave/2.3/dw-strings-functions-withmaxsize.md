---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f70889717c7224156db3efb38fee0a480ce98df2d9fcfeef1fa93c9e0f0c0e8a
title: withMaxSize
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-strings-functions-withmaxsize.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-strings-functions-withmaxsize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c4751ac3442c52cbd142a7756663728d0dac2622bbc0b1d3e917a520365a5d2d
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

# withMaxSize

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## withMaxSize(String, Number): String

Checks that the string length isn’t greater than the specified `maxLength`. If the string is longer,
the function returns a substring that starts at the beginning of the string and is `maxLength`
characters long.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>maxLength</code></p></td><td><p>The maximum length of the string.</p></td></tr></tbody></table>

### Example

This example shows how `withMaxSize` behaves with different inputs and sizes. Note that if
`withMaxSize` is 0, the function returns an empty string. If the input is `null`, the output is
always `null`.

#### Source

```DataWeave
%dw 2.0
import withMaxSize from dw::core::Strings
output application/json
---
{
   a: "123" withMaxSize 10,
   b: "123" withMaxSize 3,
   c: "123" withMaxSize 2,
   d: "" withMaxSize 0,
   e: null withMaxSize 23,
}
```

#### Output

```JSON
{
  "a": "123",
  "b": "123",
  "c": "12",
  "d": "",
  "e": null
}
```

## withMaxSize(Null, Number): Null

Helper function that enables `withMaxSize` to work with a `null` value.
