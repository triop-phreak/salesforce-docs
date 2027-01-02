---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7e87e924b130a32a8a84286087d5c9691bce50e7d85b69bbc7cd7951f910329a
title: isHandledBy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-mime-functions-ishandledby.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-mime-functions-ishandledby
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 46f6be194597c0bd06c1240ed2baa706b349ab374daf77ddc29bd57ddf78207c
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

# isHandledBy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isHandledBy(base: MimeType, other: MimeType): Boolean

Returns `true` if the given `MimeType` value is handled by the base `MimeType` value.

_Introduced in DataWeave version 2.7.0._

### Parameters

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><p><code>base</code></p></td><td><p><code>MimeType</code></p></td><td><p>The MIME type value used as baseline.</p></td></tr><tr><td><p><code>other</code></p></td><td><p><code>MimeType</code></p></td><td><p>The MIME type value to be validated.</p></td></tr></tbody></table>

### Example

This example tests how MIME types handles several validations.

#### Source

```DataWeave
%dw 2.0
import * from dw::module::Mime
output application/json

var JSON = {'type': "application", subtype: "json", parameters: {}}
var MULTIPART = {'type': "multipart", subtype: "form-data", parameters: {boundary: "my-boundary"}}
var ALL = {'type': "*", subtype: "*", parameters: {}}
---
{
  a: isHandledBy(JSON, JSON),
  b: isHandledBy({'type': "*", subtype: "json", parameters: {}}, JSON),
  c: isHandledBy({'type': "application", subtype: "*", parameters: {}}, JSON),
  d: isHandledBy(ALL, MULTIPART),
  e: isHandledBy(MULTIPART, ALL),
  f: isHandledBy(JSON, MULTIPART),
  g: isHandledBy(
    {'type': "application", subtype: "*+xml", parameters: {}},
    {'type': "application", subtype: "soap+xml", parameters: {}})
}
```

#### Output

```Json
{
  "a": true,
  "b": true,
  "c": true,
  "d": true,
  "e": false,
  "f": false,
  "g": true
}
```
