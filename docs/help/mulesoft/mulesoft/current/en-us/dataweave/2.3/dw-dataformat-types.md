---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 965145fbebeeb8af395c34060af5951ac21e6fefe593ddf75593c47ad6b3fd65
title: DataFormat Types (dw::extension::DataFormat)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-dataformat-types.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-dataformat-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a6e3cd6fc675e1513addb6b37689aea099272c9f1d6a02364079807352cc0eb3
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

# DataFormat Types (dw::extension::DataFormat)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The DataFormat module contains what you need to register a new data format for the DataWeave
language. For an example, see
[Custom Data Formats Example](https://github.com/mulesoft-labs/data-weave-custom-data-format).

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>DataFormat</p></td><td><p><code>type DataFormat = { binaryFormat?: Boolean, defaultCharset?: String, fileExtensions?: Array&lt;String&gt;, acceptedMimeTypes: Array&lt;MimeType&gt;, reader: (content: Binary, charset: String, settings: ReaderSettings) -&gt; Any, writer: (value: Any, settings: WriterSettings) -&gt; Binary }</code></p></td><td><div><div><p>Represents the DataFormat definition.</p></div><div><ul><li><p><code>binaryFormat?: Boolean</code>: True if this is data format is represented in a binary representation instead of text. If not present, false.</p></li><li><p><code>defaultCharset?: String</code>: The default charset of this format, if any.</p></li><li><p><code>fileExtensions?: Array&lt;String&gt;</code>: Returns the list of file extensions with the . (".json", ".xml", etc…​) that should be assigned to this Data Format</p></li><li><p><code>acceptedMimeTypes: Array&lt;MimeType&gt;</code> The list of MimeTypes that are accepted.</p></li><li><p><code>reader: (content: Binary, charset: String, settings: ReaderSettings) → Any</code>: This function will be in charge of reading the raw content and transform it into the DataWeave canonical model.</p></li><li><p><code>writer: (value:Any, settings:WriterSettings) → Binary</code>: This function will be in charge of writing the DataWeave canonical model into Binary content.</p></li></ul></div></div></td></tr><tr><td><p>EmptySettings</p></td><td><p><code>type EmptySettings = Object</code></p></td><td><p>Represents a configuration with no Settings.</p></td></tr><tr><td><p>EncodingSettings</p></td><td><p><code>type EncodingSettings = { encoding?: String }</code></p></td><td><div><div><p>Represents an Encoding Settings:</p></div><div><ul><li><p><code>encoding?: String</code>: Encoding to be used by this writer.</p></li></ul></div></div></td></tr><tr><td><p>MimeType</p></td><td><p><code>type MimeType = String</code></p></td><td><p>Represents a MimeType, such as <code>application/json</code>.</p></td></tr><tr><td><p>Settings</p></td><td><p><code>type Settings = Object</code></p></td><td><p>Represents reader or writer configuration Settings.</p></td></tr></tbody></table>
