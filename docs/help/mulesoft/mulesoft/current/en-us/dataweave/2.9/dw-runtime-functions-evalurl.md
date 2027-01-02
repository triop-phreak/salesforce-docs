---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0010aaf1d14f7460f7c1efc0f385da91dbae1481bf37c99848049f5a68f9d3e3
title: evalUrl
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-runtime-functions-evalurl.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-runtime-functions-evalurl
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ae28b449bb0a914fa02c3256da897b6a3b4386b5b645feb997e3bc64fe281bd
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

# evalUrl

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## evalUrl(url: String, readerInputs: Dictionary<ReaderInput> = {}, inputValues: Dictionary<Any> = {}, configuration: RuntimeExecutionConfiguration = {}): EvalResult

Evaluates the script at the specified URL.

_Experimental:_ This function is an experimental feature that is subject to change or removal from
future versions of DataWeave.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>url</code></p></td><td><p>Name of the file execute.</p></td></tr><tr><td><p><code>readerInputs</code></p></td><td><p>Inputs to read and bind to the execution.</p></td></tr><tr><td><p><code>inputValues</code></p></td><td><p>Inputs to bind directly to the execution.</p></td></tr><tr><td><p><code>configuration</code></p></td><td><p>The runtime configuration.</p></td></tr></tbody></table>

### Example

This example shows how `evalUrl` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::Runtime
var jsonValue = {
  value: '{"name": "Mariano"}' as Binary {encoding: "UTF-8"},
  encoding: "UTF-8",
  properties: {},
  mimeType: "application/json"
}

var Utils = "fun sum(a,b) = a +b"
output application/json
---
{
  "execute_ok" : evalUrl("classpath://org/mule/weave/v2/engine/runtime_evalUrl/example.dwl", {"payload": jsonValue }),
  "execute_ok_withValue" : evalUrl("classpath://org/mule/weave/v2/engine/runtime_evalUrl/example.dwl", {}, {"payload": {name: "Mariano"}})
}
```

#### Output

```Json
{
   "execute_ok": {
     "success": true,
     "value": "Mariano",
     "logs": [

     ]
   },
   "execute_ok_withValue": {
     "success": true,
     "value": "Mariano",
     "logs": [

     ]
   }
 }
```
