---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1f4fa5a23349c1645df5b43705cc81582a84d5a84a6b2b93095562fdbf22ff47
title: endsWith
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-core-functions-endswith.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-core-functions-endswith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: db295821d20e6e9653409b49cb6b192200066bdb169dd71ee9cdb79173c937f4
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
