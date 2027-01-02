---
product: DataWeave
version: 2.13
is-latest-version: true
---

# Mime Types (dw::module::Mime)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>MimeType</p></td><td><div><div><p><code>type MimeType = { "type": String, subtype: String, parameters: MimeTypeParameter }</code></p></div></div></td><td><div><div><p>DataWeave type for representing a MIME type. Supports the following fields:</p></div><div><ul><li><p><code>type</code>: Represents the general category into which the data type falls, such as 'video' or 'text'.</p></li><li><p><code>subtype</code>: Identifies the exact kind of data of the specified type the MIME type represents.</p></li><li><p><code>parameters</code>: Parameters attached to the MIME type.</p></li></ul></div><div><p><em>Introduced in DataWeave version 2.7.0.</em></p></div></div></td></tr><tr><td><p>MimeTypeError</p></td><td><div><div><p><code>type MimeTypeError = { message: String }</code></p></div></div></td><td><div><div><p>DataWeave type of the data that returns when a <code>fromString</code> function fails. Supports the following fields:</p></div><div><ul><li><p><code>message</code>: The error message.</p></li></ul></div><div><p><em>Introduced in DataWeave version 2.7.0.</em></p></div></div></td></tr><tr><td><p>MimeTypeParameter</p></td><td><div><div><p><code>type MimeTypeParameter = { _?: String }</code></p></div></div></td><td><div><div><p>DataWeave type for representing a MIME type parameter.</p></div><div><p><em>Introduced in DataWeave version 2.7.0.</em></p></div></div></td></tr></tbody></table>
