---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bd948b9c8447d05a99631f8cf55392a686e15cc84ce1f46e1022d6da247ae3a5
title: everyCharacter
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-strings-functions-everycharacter.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-strings-functions-everycharacter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 70fee03f6300e1c17946622b8ffad3226e0d69af86f668870c73015132944c48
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

# everyCharacter

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## everyCharacter(text: String, condition: (character: String) -> Boolean): Boolean

Checks whether a condition is valid for _every_ character in a string.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The string to check.</p></td></tr><tr><td><p><code>condition</code></p></td><td><p>Expression that iterates through the characters in the string that it checks and returns a Boolean value.</p></td></tr></tbody></table>

### Example

This example determines whether a string is composed of only digits and spaces.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Strings
output application/json
---
"12 34  56" everyCharacter $ == " " or isNumeric($)
```

#### Output

```Json
true
```

## everyCharacter(text: Null, condition: (character: Nothing) -> Any): true

Helper function that enables `everyCharacter` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
