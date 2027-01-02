---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 65734678921f67a78f2381cca26dcfb43de4f210fdacfc197fae726e96bdfc56
title: everyEntry
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-objects-functions-everyentry.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-objects-functions-everyentry
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1d09587612d279b15ed805e85cce6e9cdaaf5f485d1abc1804023821d66fd025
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

# everyEntry

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## everyEntry(Object, (value: Any, key: Key) -> Boolean): Boolean

Returns `true` if every entry in the object matches the condition.

The function stops iterating after the first negative evaluation of an element in the object.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>object</code></p></td><td><p>The object to evaluate.</p></td></tr><tr><td><p><code>condition</code></p></td><td><p>The condition to apply to each element.</p></td></tr></tbody></table>

### Example

This example shows how `everyEntry` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import everyEntry from dw::core::Objects
output application/json
---
{
    a: {} everyEntry (value, key) -> value is String,
    b: {a: "", b: "123"} everyEntry (value, key) -> value is String,
    c: {a: "", b: 123} everyEntry (value, key) -> value is String,
    d: {a: "", b: 123} everyEntry (value, key) -> key as String == "a",
    e: {a: ""} everyEntry (value, key) -> key as String == "a",
    f: null everyEntry ((value, key) -> key as String == "a")
}
```

#### Output

```Json
{
  "a": true,
  "b": true,
  "c": false,
  "d": false,
  "e": true,
  "f": true
}
```

## everyEntry(Null, (Nothing, Nothing) -> Boolean): Boolean

Helper function that enables `everyEntry` to work with a `null` value.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._
