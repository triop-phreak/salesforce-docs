---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 16b2441a9b29b7884841b2fd17497715c5ab4c7d5fbcbf57cbe9a0c2011372ec
title: valueSet
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-objects-functions-valueset.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-objects-functions-valueset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41931bf4c35075edbd5a9e907f102b7732cd5191a2b57d5ab1775b87d0648c22
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
---

# valueSet

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## valueSet<K, V>(obj: { (K)?: V }): Array<V>

Returns an array of the values from key-value pairs in an object.

_This function is **Deprecated**. Use [dw::Core::valuesOf](https://docs.mulesoft.com/dataweave/2.4/dw-core-functions-valuesof), instead._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>obj</code></p></td><td><p>The object to evaluate.</p></td></tr></tbody></table>

### Example

This example returns the values from the input object.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Objects
output application/json
---
{ "valueSet" : valueSet({a: true, b: 1}) }
```

#### Output

```JSON
{ "valueSet" : [true,1] }
```
