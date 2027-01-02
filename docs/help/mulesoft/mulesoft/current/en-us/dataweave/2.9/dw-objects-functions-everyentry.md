---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0173561583ba924f1dc4bca5ce924aea4d2a7e1cd5bd59cc711b5b1bc0b779b1
title: everyEntry
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-objects-functions-everyentry.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-objects-functions-everyentry
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0f6db8138a51bc6181b7a0fb131740f1da22d6b22473e7a04ac03b80e8758a0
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

# everyEntry

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## everyEntry(object: Object, condition: (value: Any, key: Key) -> Boolean): Boolean

Returns `true` if every entry in the object matches the condition.

The function stops iterating after the first negative evaluation of an element in the object.

_Introduced in DataWeave version 2.3.0._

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

## everyEntry(list: Null, condition: (Nothing, Nothing) -> Boolean): Boolean

Helper function that enables `everyEntry` to work with a `null` value.

_Introduced in DataWeave version 2.3.0._
