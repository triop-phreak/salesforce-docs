---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9f8c50b24f8f74282a966960e3e15a262af13fa6d476cdeb4128e2c1e99e55fa
title: filterObject
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-core-functions-filterobject.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-core-functions-filterobject
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f2353290739118240460faa14fdef93b9574c47328047b12f30d737778f71e68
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

# filterObject

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## filterObject<K, V>(@StreamCapable value: { (K)?: V }, criteria: (value: V, key: K, index: Number) -> Boolean): { (K)?: V }

Iterates a list of key-value pairs in an object and applies an expression that returns only matching
objects, filtering out the rest from the output.

The expression must return `true` or `false`. If the expression returns `true` for a key, value, or
index of an object, the object gets captured in the output. If it returns `false` for any of them,
the object gets filtered out of the output. If there are no matches, the output array will be empty.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>value</code></p></td><td><p>The source object to evaluate.</p></td></tr><tr><td><p><code>criteria</code></p></td><td><p>Boolean expression that selects a <code>value</code>, <code>key</code>, or <code>index</code> of the object.</p></td></tr></tbody></table>

### Example

This example outputs an object if its value equals `"apple"`.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{"a" : "apple", "b" : "banana"} filterObject ((value) -> value == "apple")
```

#### Output

```JSON
{ "a": "apple" }
```

### Example

This example only outputs an object if the key starts with "letter". The DataWeave `startsWith`
function returns `true` or `false`. Note that you can use the anonymous parameter for the key to
write the expression `((value, key) → key startsWith "letter")`: ($$ startsWith "letter")\`

#### Source

```DataWeave
%dw 2.0
output application/json
---
{"letter1": "a", "letter2": "b", "id": 1} filterObject ((value, key) -> key startsWith "letter")
```

#### Output

```JSON
{ "letter1": "a", "letter2": "b" }
```

### Example

This example only outputs an object if the index of the object in the array is less than 1, which is
always true of the first object. Note that you can use the anonymous parameter for the index to
write the expression `((value, key, index) → index < 1)`: `($$$ < 1)`

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ "1": "a", "2": "b", "3": "c"} filterObject ((value, key, index) -> index < 1)
```

#### Output

```json
{ "1": "a" }
```

### Example

This example outputs an object that contains only the values that are not `null` in the input JSON
object.

#### Source

```DataWeave
%dw 2.0
output application/json
var myObject = {
    str1 : "String 1",
    str2 : "String 2",
    str3 : null,
    str4 : "String 4",
}
---
myObject filterObject $ != null
```

#### Output

```json
{
  "str1": "String 1",
  "str2": "String 2",
  "str4": "String 4"
}
```

## filterObject(value: Null, criteria: (value: Nothing, key: Nothing, index: Nothing) -> Any): Null

Helper function that enables `filterObject` to work with a `null` value.
