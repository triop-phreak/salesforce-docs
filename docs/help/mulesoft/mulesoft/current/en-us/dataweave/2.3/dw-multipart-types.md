---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bca14390d75b612cbafadc461141c10b69197e9cbaee0a804a07d986e36e7a46
title: Multipart Types (dw::module::Multipart)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-multipart-types.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-multipart-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e0eaf20330bb2ae1be22162929a6d97ce359b9776efe0d9e13d062c75507695d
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

# Multipart Types (dw::module::Multipart)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>Multipart</p></td><td><p><code>type Multipart = { preamble?: String, parts: { _?: MultipartPart } }</code></p></td><td><p><code>MultiPart</code> type, a data structure for a complete <code>Multipart</code> format. See the output example for the Multipart <code>form</code> function <a href="https://docs.mulesoft.com/dataweave/2.3/dw-multipart-functions-form">documentation</a>.</p></td></tr><tr><td><p>MultipartPart</p></td><td><p><code>type MultipartPart = { headers?: { "Content-Disposition"?: { name: String, filename?: String }, "Content-Type"?: String }, content: Any }</code></p></td><td><p><code>MultipartPart</code> type, a data structure for a part within a <code>MultiPart</code> format. See the output examples for the Multipart <code>field</code> function <a href="https://docs.mulesoft.com/dataweave/2.3/dw-multipart-functions-field">documentation</a>.</p></td></tr></tbody></table>
