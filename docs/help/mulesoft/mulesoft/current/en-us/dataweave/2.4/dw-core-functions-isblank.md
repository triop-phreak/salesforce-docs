---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7be06ca3f9189783131bfcdf7d7a04d4cf9feb461df93faf6c493a57f525cda4
title: isBlank
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-core-functions-isblank.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-core-functions-isblank
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8e669afaee8412bc53b9a25b0b31a77b4f9769cf0d63d41ee2e7ea25235a1a5f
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

# isBlank

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isBlank(text: String | Null): Boolean

Returns `true` if the given string is empty (`""`), completely composed of whitespaces, or `null`.
Otherwise, the function returns `false`.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>An input string to evaluate.</p></td></tr></tbody></table>

### Example

This example indicates whether the given values are blank. It also uses the `not` and `!` operators
to check that a value is not blank. The `!` operator is supported starting in Dataweave 2.2.0. Use
`!` only in Mule 4.2 and later versions.

#### Source

```DataWeave
%dw 2.0
output  application/json
var someString = "something"
var nullString = null
---
{
  // checking if the string is blank
  "emptyString" : isBlank(""),
  "stringWithSpaces" : isBlank("      "),
  "textString" : isBlank(someString),
  "somePayloadValue" : isBlank(payload.nonExistingValue),
  "nullString" : isBlank(nullString),

  // checking if the string is not blank
  "notEmptyTextString" : not isBlank(" 1234"),
  "notEmptyTextStringTwo" : ! isBlank("")
}
```

#### Output

```JSON
{
  "emptyString": true,
  "stringWithSpaces": true,
  "textString": false,
  "somePayloadValue": true,
  "nullString": true,
  "notEmptyTextString": true,
  "notEmptyTextStringTwo": false
}
```
