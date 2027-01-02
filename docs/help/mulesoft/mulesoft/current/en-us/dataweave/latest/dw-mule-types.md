---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 44e49193cf4d1322967357a4588aad5398a4a5de337c72a31822b08faa9f56c6
title: Mule Types (dw::Mule)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-mule-types.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-mule-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 466f429f9a229ea1d019a1cac057a01f7c6301548b7c5519ff4d3259a9ab525b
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

# Mule Types (dw::Mule)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>Error</p></td><td><div><div><p><code>type Error = { description?: String, detailedDescription?: String, errorType?: ErrorType, childErrors?: Array&lt;Error&gt; }</code></p></div></div></td><td><div><div><p>Type that represents an Error and contains the following fields:</p></div><div><ul><li><p><code>description</code>: Concise description of the error.</p></li><li><p><code>detailedDescription</code>: Detailed description of the error. This message can include information specific to a Java exception.</p></li><li><p><code>errorType</code>: Returns the type of the error.</p></li><li><p><code>childErrors</code>: Lists child Errors, if any. For example, the Scatter-Gather router might throw an error aggregating all of its routes errors as children. Not all failing components aggregate errors, so this type can return an empty collection.</p></li></ul></div></div></td></tr><tr><td><p>ErrorType</p></td><td><div><div><p><code>type ErrorType = { identifier?: String, namespace?: String, parentErrorType?: ErrorType | Null }</code></p></div></div></td><td><div><div><p>A type of error that a Mule component can throw.</p></div><div><p>The error type has a <code>identifier</code> string that end users can provide in the Mule configuration.</p></div><div><p>Every error belongs to a <code>namespace</code> to avoid collisions with errors that have the same <code>identifier</code> string but belong to different namespace.</p></div><div><p>Error types can be a specialization of a more general error type, in which case the <code>parentErrorType</code> should return the more general error type. This type is used during error type matching within error handlers. So when selecting the general error type for error handling, it also handles the more specialized error types.</p></div></div></td></tr><tr><td><p>Message</p></td><td><div><div><p><code>type Message = Object {class: "org.mule.runtime.api.message.Message"}</code></p></div></div></td><td><div><div><p>Type that represents a Mule message.</p></div></div></td></tr></tbody></table>
