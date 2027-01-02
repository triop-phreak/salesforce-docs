---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 060fbf0bb0ce6a7dd636f433d58999d8d5d9906c229a38478d48811e226aff28
title: match
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-match.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-match
source_site: docs.mulesoft.com
content_type: documentation
content_hash: afc0b8f3532a4c02774c4ec9cb932b06e81f11d9e608f0160c1586a4dbfa2d42
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# match

## [](#match1)match(String, Regex): Array<String>

Uses a Java regular expression (regex) to match a string and then separates it into capture groups. Returns the results in an array.

Note that you can use `match` for pattern matching expressions that include [case statements](https://docs.mulesoft.com/dataweave/2.3/dataweave-pattern-matching).

### [](#parameters)Parameters

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Name</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A string.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>matcher</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A Java regex for matching characters in the <code>text</code>.</p></td>
</tr>
</tbody>
</table>

### [](#example)Example

In this example, the regex matches the input email address and contains two capture groups within parentheses (located before and after the `@`). The result is an array of elements: The first matching the entire regex, the second matching the initial capture group (**) in the the regex, the third matching the last capture group (`[a-z]`**).

#### [](#source)Source

```DataWeave
%dw 2.0
output application/json
---
"me@mulesoft.com" match(/([a-z]*)@([a-z]*).com/)
```

#### [](#output)Output

```JSON
[
  "me@mulesoft.com",
  "me",
  "mulesoft"
]
```

### [](#example-2)Example

This example outputs matches to values in an array that end in `4`. It uses `flatMap` to iterate over and flatten the list.

#### [](#source-2)Source

```DataWeave
%dw 2.0
var a = '192.88.99.0/24'
var b = '192.168.0.0/16'
var c = '192.175.48.0/24'
output application/json
---
[ a, b, c ] flatMap ( $ match(/.*[$4]/) )
```

#### [](#output-2)Output

```JSON
[  "192.88.99.0/24", "192.175.48.0/24" ]
```