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

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="dw-multipart-functions-field">field</a></p></td><td><p>Creates a <code>MultipartPart</code> data structure using the specified part name, input content for the part, format (or mime type), and optionally, file name.</p></td></tr><tr><td><p><a href="dw-multipart-functions-file">file</a></p></td><td><p>Creates a <code>MultipartPart</code> data structure from a resource file.</p></td></tr><tr><td><p><a href="dw-multipart-functions-form">form</a></p></td><td><p>Creates a <code>Multipart</code> data structure using a specified array of parts.</p></td></tr><tr><td><p><a href="dw-multipart-functions-generateboundary">generateBoundary</a></p></td><td><p>Helper function for generating boundaries in <code>Multipart</code> data structures.</p></td></tr></tbody></table>

## Types

- [Multipart Types](dw-multipart-types)
