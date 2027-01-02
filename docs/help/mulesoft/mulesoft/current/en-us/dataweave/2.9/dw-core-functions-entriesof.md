---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ea0c24c35ab4a905605c70cfba6a8ee7edf079756263b38cd8815e9edf415bef
title: entriesOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-core-functions-entriesof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-core-functions-entriesof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 18f68367eeb503e852536e134cc50cf5f44d24ce2abbcef6f4b323fbbf39dfa9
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
