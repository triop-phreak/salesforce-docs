---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ab6d8712226e38ae6ac3c3a26cb886df84c3fbe2388a5d3419bf08c9cbe7d493
title: isBlank
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-isblank.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-isblank
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 19837576a7816ece3eb225ff748606792bab6664f23c78a23b42d08552047f04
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

# isBlank

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isBlank(String | Null): Boolean

Returns `true` if the given string is empty (`""`), completely composed of whitespaces, or `null`.
Otherwise, the function returns `false`.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>An input string to evaluate.</p></td></tr></tbody></table>

### Example

This example indicates whether the given values are blank. It also uses the `not` and `!` operators
to check that a value is not blank.

The `!` operator is supported starting in Dataweave 2.2.0. Use `!` only in Mule 4.2 and later
versions.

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
