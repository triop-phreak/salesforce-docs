---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6a2f62c55bed15e4ee17954809dc2f5867a2b78fb16f38038e94fd609f58d3f0
title: Mule Types (Mule)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-mule-types.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-mule-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ceb7e052777fe3762c2b9d2b2caf7f02a33c53570b0905ca9102e738f557e42a
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
---

# Mule Types (Mule)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>Error</p></td><td><div><div><p><code>type Error = { description?: String, detailedDescription?: String, errorType?: ErrorType, childErrors?: Array&lt;Error&gt; }</code></p></div></div></td><td><div><div><p>A complex type that represents an Error:</p></div><div><ul><li><p><code>description?: String</code>: Concise description of the error.</p></li><li><p><code>detailedDescription?: String</code>: Detailed description of the error. This message can include information specific to a Java exception.</p></li><li><p><code>errorType?: ErrorType</code>: Returns the type of the error.</p></li><li><p><code>childErrors?: Array&lt;Error&gt;</code>: Lists child Errors, if any. For example, the Scatter-Gather router might throw an error aggregating all of its routing errors as children.</p></li></ul></div><div><p>Not all failing components aggregate errors, so this type can return an empty collection.</p></div></div></td></tr><tr><td><p>ErrorType</p></td><td><div><div><p><code>type ErrorType = { identifier?: String, namespace?: String, parentErrorType?: ErrorType }</code></p></div></div></td><td><div><div><p>A type of error that a Mule component can throw.</p></div><div><ul><li><p>The error type has a <code>identifier</code> string that end users can provide in the Mule configuration.</p></li><li><p>Every error belongs to a <code>namespace</code> to avoid collisions with errors that have the same <code>identifier</code> string but belong to different namespace.</p></li><li><p>Error types can be a specialization of a more general error type, in which case the <code>parentErrorType</code> should return the more general error type. This type is used during error type matching within error handlers. So when selecting the general error type for error handling, it also handles the more specialized error types.</p></li></ul></div></div></td></tr><tr><td><p>Message</p></td><td><div><div><p><code>type Message = Object {class: "org.mule.runtime.api.message.Message"}</code></p></div></div></td><td><div><div><p>Type that represents a Mule message.</p></div></div></td></tr></tbody></table>
