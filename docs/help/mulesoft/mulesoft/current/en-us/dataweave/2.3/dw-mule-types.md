---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ead56340c46a73e87fa12db22c8d058a1c654baa1d5fc08d6d78572ef2c979a8
title: Mule Types (Mule)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-mule-types.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-mule-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6f767759deb01e837fa1b7d495280ea7cd129c28ff39f2465a30a32e1a009f6a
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

# Mule Types (Mule)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>Error</p></td><td><p><code>type Error = { description?: String, detailedDescription?: String, errorType?: ErrorType, childErrors?: Array&lt;Error&gt; }</code></p></td><td><div><div><p>A complex type that represents an Error:</p></div><div><ul><li><p><code>description?: String</code>: Concise description of the error.</p></li><li><p><code>detailedDescription?: String</code>: Detailed description of the error. This message can include information specific to a Java exception.</p></li><li><p><code>errorType?: ErrorType</code>: Returns the type of the error.</p></li><li><p><code>childErrors?: Array&lt;Error&gt;</code>: Lists child Errors, if any. For example, the Scatter-Gather router might throw an error aggregating all of its routing errors as children.</p></li></ul></div><div><p>Not all failing components aggregate errors, so this type can return an empty collection.</p></div></div></td></tr><tr><td><p>ErrorType</p></td><td><p><code>type ErrorType = { identifier?: String, namespace?: String, parentErrorType?: ErrorType }</code></p></td><td><div><div><p>A type of error that a Mule component can throw.</p></div><div><ul><li><p>The error type has a <code>identifier</code> string that end users can provide in the Mule configuration.</p></li><li><p>Every error belongs to a <code>namespace</code> to avoid collisions with errors that have the same <code>identifier</code> string but belong to different namespace.</p></li><li><p>Error types can be a specialization of a more general error type, in which case the <code>parentErrorType</code> should return the more general error type. This type is used during error type matching within error handlers. So when selecting the general error type for error handling, it also handles the more specialized error types.</p></li></ul></div></div></td></tr><tr><td><p>Message</p></td><td><p><code>type Message = Object {class: "org.mule.runtime.api.message.Message"}</code></p></td><td><p>Type that represents a Mule message.</p></td></tr></tbody></table>
