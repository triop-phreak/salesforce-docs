---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 991992b17ad0c355c4af136d51640c606f8401e7f1cf8e8cfce3a9b0e761eb90
title: Multipart (dw::module::Multipart)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-multipart.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-multipart
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 10b7b3d41830c388dda4c428e4f379851ac0eb5a129669cab5ef17757871dd9f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
---

# Multipart (dw::module::Multipart)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This helper module provide functions for creating MultiPart and formats and parts (including fields
and boundaries) of MultiPart formats.

To use this module, you must import it into your DataWeave code, for example, by adding the line
`import dw::module::Multipart` to the header of your DataWeave script.

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.11/dw-multipart-functions-field">field</a></p></td><td><p>Creates a <code>MultipartPart</code> data structure using the specified part name, input content for the part, format (or mime type), and optionally, file name.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.11/dw-multipart-functions-file">file</a></p></td><td><p>Creates a <code>MultipartPart</code> data structure from a resource file.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.11/dw-multipart-functions-form">form</a></p></td><td><p>Creates a <code>Multipart</code> data structure using a specified array of parts.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.11/dw-multipart-functions-generateboundary">generateBoundary</a></p></td><td><p>Helper function for generating boundaries in <code>Multipart</code> data structures.</p></td></tr></tbody></table>

## Types

- [Multipart Types](https://docs.mulesoft.com/dataweave/2.11/dw-multipart-types)
