---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6ff6ba80188b3c06f02113b27c3cb3f500d855f74ac63fd510ab115c6945373a
title: endsWith
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-core-functions-endswith.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-core-functions-endswith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 635e1722d6f5bb7dc9aba013812f6bc157b6c4aeab56155acdd36a316e15d99e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.9"
latest: false
---
---
product: DataWeave
version: 2.9
---

# endsWith

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## endsWith(text: String, suffix: String): Boolean

Returns `true` if a string ends with a provided substring, `false` if not.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string (a <code>String</code>).</p></td></tr><tr><td><p><code>suffix</code></p></td><td><p>The suffix string to find at the end of the input string.</p></td></tr></tbody></table>

### Example

This example finds "no" (but not "to") at the end of "Mariano".

#### Source

```DataWeave
%dw 2.0
output application/json
---
[ "Mariano" endsWith "no", "Mariano" endsWith "to" ]
```

#### Output

```JSON
[ true, false ]
```

## endsWith(text: Null, suffix: Any): false

Helper function that enables `endsWith` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
