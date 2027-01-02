---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 48bd147dc5eb92cabf56f08861bb90745b88cdc8f1fd29964a898b2f3ce06540
title: entrySet
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-objects-functions-entryset.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-objects-functions-entryset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba5326fead6ef14ddd0d177ab634273445c0a3ad329c6c3d486203f57dfee021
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

# entrySet

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## entrySet(T): Array<{| key: Key, value: Any, attributes: Object |}>

Returns an array of key-value pairs that describe the key, value, and any attributes in the input
object.

This method is **Deprecated**. Use `entriesOf` from Core module, instead.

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
