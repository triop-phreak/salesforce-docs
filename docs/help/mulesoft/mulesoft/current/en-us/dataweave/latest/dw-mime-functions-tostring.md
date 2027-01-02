---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 26060ff00a58c68918cba55757913d902f6d1c0f7ae0afabb994052ae43be14b
title: toString
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-mime-functions-tostring.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-mime-functions-tostring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7bd5992a5a57b1e2bf8aa59c4d2581fdd88ad8969dce79ff7fdddc59c5f8e6e3
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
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
