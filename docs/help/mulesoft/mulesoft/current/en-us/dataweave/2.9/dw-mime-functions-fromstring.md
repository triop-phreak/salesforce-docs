---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e10c070edb8f3145be1c265b38fe8c750e84db6f203944ea1d7134da3bfa99e
title: fromString
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-mime-functions-fromstring.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-mime-functions-fromstring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5bcebc458e855ed86ba3af8f9c385e92861ee0b23801ef5160dbf7067871a966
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

# fromString

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## fromString(mimeType: String): Result<MimeType, MimeTypeError>

Transforms a MIME type string value representation to a `MimeType`.

_Introduced in DataWeave version 2.7.0._

### Parameters

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><p><code>mimeType</code></p></td><td><p>String</p></td><td><p>The MIME type string value to transform to a <code>MimeType</code>.</p></td></tr></tbody></table>

### Example

This example transforms a MIME type string value without `parameters` to a `MimeType` value.

#### Source

```DataWeave
%dw 2.0
import * from dw::module::Mime
output application/json
---
fromString("application/json")
```

#### Output

```Json
{
  "success": true,
  "result": {
      "type": "application",
      "subtype": "json",
      "parameters": {}
  }
}
```

### Example

This example transforms a MIME type string value that includes a `parameters` to a `MimeType` value.

#### Source

```DataWeave
%dw 2.0
import * from dw::module::Mime
output application/json
---
fromString("multipart/form-data; boundary=the-boundary")
```

#### Output

```Json
{
  "success": true,
  "result": {
      "type": "multipart",
      "subtype": "form-data",
      "parameters": {
          "boundary": "the-boundary"
      }
  }
}
```

### Example

This example transforms an invalid MIME type string value.

#### Source

```DataWeave
%dw 2.0
import * from dw::module::Mime
output application/json
---
fromString("Invalid MIME type")
```

#### Output

```Json
{
  "success": false,
  "error": {
      "message": "Unable to find a sub type in `Invalid MIME type`."
  }
}
```
