---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7b4f6fd484eea264cc19b457870976e4a1f7ec881c288c168825570ea598ea4f
title: try
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-runtime-functions-try.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-runtime-functions-try
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f3495fce2af8faa225368ba44b4f0bac8d94cda9eb3bf6466e802e94bf44bd67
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

# try

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## try(() -> T): TryResult<T>

Evaluates the delegate function and returns an object with `success: true` and `result` if the
delegate function succeeds, or an object with `success: false` and `error` if the delegate function
throws an exception.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>delegate</code></p></td><td><p>The function to evaluate.</p></td></tr></tbody></table>

### Example

This example calls the `try` function using the `randomNumber` function as argument.  
The function `randomNumber` generates a random number and calls `fail` if the number is higher than
0.5. The declaration of this function is in the script’s header.

#### Source

```DataWeave
%dw 2.0
import try, fail from dw::Runtime
output application/json
fun randomNumber() =
if(random() > 0.5)
  fail("This function is failing")
 else
  "OK"
---
try(() -> randomNumber())
```

#### Output

When `randomNumber` fails, the output is:

```JSON
{
  "success": false,
  "error": {
    "kind": "UserException",
    "message": "This function is failing",
    "location": "Unknown location",
    "stack": [
      "fail (anonymous:0:0)",
      "myFunction (anonymous:1:114)",
      "main (anonymous:1:179)"
    ]
  }
}
```

When `randomNumber` succeeds, the output is:

```JSON
{
  "success": true,
  "result": "OK"
}
```

The `orElseTry` and `orElse` functions will also continue processing if the `try` function fails.
See the `orElseTry` and `orElse` documentation for more complete examples of handling failing `try`
function expressions.

Note: Instead of using the `orElseTry` and `orElse` functions, based on the output of the `try`
function, you can add conditional logic to execute when the result is `success: true` or
`success: false`.
