---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 90fc7c8cfb08041137d4bc4ed269f9bff1d4e8718bf2076604919d35274a359a
title: toString
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-mime-functions-tostring.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-mime-functions-tostring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 836ecf52b47e54342f7518d4172da708116ac8f04abc1208ab5438c1418d658d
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

# toString

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## toString(mimeType: MimeType): String

Transforms a `MimeType` value to a string representation.

_Introduced in DataWeave version 2.7.0._

### Parameters

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><p><code>mimeType</code></p></td><td><p><code>MimeType</code></p></td><td><p>The MIME type value to transform to a <code>String</code>.</p></td></tr></tbody></table>

### Example

This example transforms a `MimeType` value without `parameters` to a string representation.

#### Source

```DataWeave
%dw 2.0
import * from dw::module::Mime
output application/json
---
toString({'type': "application", subtype: "json", parameters: {}})
```

#### Output

```Json
"application/json"
```

### Example

This example transforms a `MimeType` value that includes a `parameters` to a string representation.

#### Source

```DataWeave
%dw 2.0
import * from dw::module::Mime
output application/json
---
toString({'type': "multipart", subtype: "form-data", parameters: {boundary: "my-boundary"}})
```

#### Output

```Json
"multipart/form-data;boundary=my-boundary"
```
