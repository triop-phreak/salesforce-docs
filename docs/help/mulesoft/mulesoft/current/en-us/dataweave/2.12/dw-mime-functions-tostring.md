---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f867e3c42689baec983827978efa563d4d3544d627f254a62d0bdc7251ec5d1f
title: toString
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-mime-functions-tostring.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-mime-functions-tostring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7f82a9d0c97d50996022340bdc66698c4c2c0b84e3b41544188a800bca0220ed
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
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
