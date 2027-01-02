---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a4ece57d7a8c864d7b7df26e973546d7af2d85c701c6c625258fc607ac20fd51
title: Runtime Types (dw::Runtime)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-runtime-types.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-runtime-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e5d9b1ec56a2dc4d1d8bd693c4e0e4787016e02ba9d9d261662aa28a4cc11b8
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

# Runtime Types (dw::Runtime)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>TryResult</p></td><td><p><code>type TryResult = { success: Boolean, result?: T, error?: { kind: String, message: String, stack?: Array&lt;String&gt;, location?: String } }</code></p></td><td><p>Object with a result or error message. If <code>success</code> is <code>false</code>, it contains the <code>error</code>. If <code>true</code>, it provides the <code>result</code>.</p></td></tr></tbody></table>
