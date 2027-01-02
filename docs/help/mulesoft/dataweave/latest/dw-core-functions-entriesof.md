---
product: DataWeave
version: 2.13
is-latest-version: true
---

# entriesOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## entriesOf<T <: Object>(obj: T): Array<{| key: Key, value: Any, attributes: Object |}>

Returns an array of key-value pairs that describe the key, value, and any attributes in the input
object.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>obj</code></p></td><td><p>The object to describe.</p></td></tr></tbody></table>

### Example

This example returns the key, value, and attributes from the object specified in the variable
`myVar`. The object is the XML input to the `read` function.

#### Source

```DataWeave
%dw 2.0
var myVar = read('<xml attr="x"><a>true</a><b>1</b></xml>', 'application/xml')
output application/json
---
{ "entriesOf" : entriesOf(myVar) }
```

#### Output

```JSON
{
  "entriesOf": [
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

## entriesOf(obj: Null): Null

Helper function that enables `entriesOf` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
