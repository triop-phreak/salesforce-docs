---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 90f8a826cee9b5cd8e6e166a15e55ba5f320623039a536a138daf821ee6e8749
title: Multipart Types (dw::module::Multipart)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-multipart-types.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-multipart-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 30bd45333672695c5c11f345630f78126f70c6f0de4020b788f027b76f601c68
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

# Multipart Types (dw::module::Multipart)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>Multipart</p></td><td><div><div><p><code>type Multipart = { preamble?: String, parts: { _?: MultipartPart } }</code></p></div></div></td><td><div><div><p><code>MultiPart</code> type, a data structure for a complete <code>Multipart</code> format. See the output example for the Multipart <code>form</code> function <a href="https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-form">documentation</a>.</p></div></div></td></tr><tr><td><p>MultipartPart</p></td><td><div><div><p><code>type MultipartPart = { headers?: { "Content-Disposition"?: { name: String, filename?: String }, "Content-Type"?: String }, content: Any }</code></p></div></div></td><td><div><div><p><code>MultipartPart</code> type, a data structure for a part within a <code>MultiPart</code> format. See the output examples for the Multipart <code>field</code> function <a href="https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-field">documentation</a>.</p></div></div></td></tr></tbody></table>
