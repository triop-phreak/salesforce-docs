---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f1145bcee9fc1357477e4c63d91196aa732dccbc410183218391f555bc6e5a66
title: decodeURI
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-url-functions-decodeuri.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-url-functions-decodeuri
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 90779094b765007723feb501ac44b562a5c235c601c9a8f0ec901510f07ed1c5
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
---
product: DataWeave
version: 2.6
---

# decodeURI

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## decodeURI(text: String): String

Decodes the escape sequences (such as `%20`) in a URI.

The function replaces each escape sequence in the encoded URI with the character that it represents,
but does not decode escape sequences that could not have been introduced by `encodeURI`. The
character `#` is not decoded from escape sequences.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The URI to decode.</p></td></tr></tbody></table>

### Example

This example decodes a URI that contains the URL percent encoding `%20`, which is used for spaces.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::URL
output application/json
---
{
  "decodeURI" : decodeURI('http://asd/%20text%20to%20decode%20/text')
}
```

#### Output

```JSON
{
  "decodeURI": "http://asd/ text to decode /text"
}
```
