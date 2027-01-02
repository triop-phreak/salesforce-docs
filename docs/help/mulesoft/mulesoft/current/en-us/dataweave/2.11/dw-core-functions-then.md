---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6515227575707a4e97fc14dda69b3b1e92f4eb9f9261835084b0a5a966c50586
title: then
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-core-functions-then.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-core-functions-then
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 04e0efb9f27202e5f8e431333d39059c2c8d3081241ba7785e0850569a6de3d0
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
---

# then

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## then(value: Null, callback: (previousResult: Nothing) -> Any): Null

Helper function that enables `then` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._

## then<T, R>(previous: T, callback: (result: T) -> R): R

This function works as a pipe that passes the value returned from the preceding expression to the
next (a callback) only if the value returned by the preceding expression is not `null`.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>previous</code></p></td><td><p>The value of the preceding expression.</p></td></tr><tr><td><p><code>callback</code></p></td><td><p>Callback that processes the result of <code>previous</code> if the result is not <code>null</code>.</p></td></tr></tbody></table>

### Example

This example shows how to use `then` to chain and continue processing the result of the previous
expression.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{
    "chainResult": ["mariano", "de Achaval"]
            reduce ((item, accumulator) -> item ++ accumulator)
            then ((result) -> sizeOf(result)),
    "referenceResult" : ["mariano", "de Achaval"]
                         map ((item, index) -> upper(item))
                         then {
                            name: $[0],
                            lastName: $[1],
                            length: sizeOf($)
                        },
    "onNullReturnNull": []
                reduce ((item, accumulator) -> item ++ accumulator)
                then ((result) -> sizeOf(result))
}
```

#### Output

```Json
{
   "chainResult": 17,
   "referenceResult": {
     "name": "MARIANO",
     "lastName": "DE ACHAVAL",
     "length": 2
   },
   "onNullReturnNull": null
 }
```
