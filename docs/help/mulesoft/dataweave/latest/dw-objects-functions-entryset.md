---
product: DataWeave
version: 2.13
is-latest-version: true
---

# entrySet

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## entrySet<T <: Object>(obj: T): Array<{| key: Key, value: Any, attributes: Object |}>

Returns an array of key-value pairs that describe the key, value, and any attributes in the input
object.

_This function is **Deprecated**. Use [dw::Core::entriesOf](dw-core-functions-entriesof), instead._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>obj</code></p></td><td><p>The <code>Object</code> to describe.</p></td></tr></tbody></table>

### Example

This example returns the key, value, and attributes in the object specified in the variable `myVar`.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Objects
var myVar = read('<xml attr="x"><a>true</a><b>1</b></xml>', 'application/xml')
output application/json
---
{ "entrySet" : entrySet(myVar) }
```

#### Output

```JSON
{
  "entrySet": [
    {
       "key": "xml",
       "value": {
         "a": "true",
         "b": "1"
       },
       "attributes": {
         "attr": "x"
       }
    }
  ]
}
```
