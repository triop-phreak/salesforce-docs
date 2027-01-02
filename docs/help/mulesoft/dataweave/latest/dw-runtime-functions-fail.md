---
product: DataWeave
version: 2.13
is-latest-version: true
---

# fail

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## fail(message: String = 'Error'): Nothing

Throws an exception with the specified message.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>message</code></p></td><td><p>An error message (<code>String</code>).</p></td></tr></tbody></table>

### Example

This example returns a failure message `Data was empty` because the expression
`(sizeOf(myVar) <= 0)` is `true`. A shortened version of the error message is shown in the output.

#### Source

```DataWeave
%dw 2.0
import * from dw::Runtime
var result = []
output application/json
---
if(sizeOf(result) <= 0) fail('Data was empty') else result
```

#### Output

```TXT
ERROR 2018-07-29 11:47:44,983 ...
*********************************
Message               : "Data was empty
...
```
