---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 82e0093d6232874c2179edc27cc7865c966993a0857d1fd01da1d6dad7445a8b
title: Multipart (dw::module::Multipart)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-multipart.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-multipart
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 40d69de16073e61ca3e5aa0dd293bdceb5953466909a347de740eb4241618093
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

# Multipart (dw::module::Multipart)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This helper module provide functions for creating MultiPart and formats and parts (including fields
and boundaries) of MultiPart formats.

To use this module, you must import it into your DataWeave code, for example, by adding the line
`import dw::module::Multipart` to the header of your DataWeave script.

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-field">field</a></p></td><td><p>Creates a <code>MultipartPart</code> data structure using the specified part name, input content for the part, format (or mime type), and optionally, file name.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-file">file</a></p></td><td><p>Creates a <code>MultipartPart</code> data structure from a resource file.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-form">form</a></p></td><td><p>Creates a <code>Multipart</code> data structure using a specified array of parts.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-generateboundary">generateBoundary</a></p></td><td><p>Helper function for generating boundaries in <code>Multipart</code> data structures.</p></td></tr></tbody></table>

## Types

- [Multipart Types](https://docs.mulesoft.com/dataweave/latest/dw-multipart-types)
