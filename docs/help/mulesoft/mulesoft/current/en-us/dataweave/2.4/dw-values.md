---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bfba088474dbe7dcafbeb69c47e20209fc4329394dffcb89432a4280dad75860
title: Values (dw::util::Values)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-values.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-values
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2140e34e09f69ac5774556b5814114ad97b47d884bb00df8a91e08ad276ca9e5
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

# Values (dw::util::Values)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This utility module simplifies changes to values.

To use this module, you must import it to your DataWeave code, for example, by adding the line
`import * from dw::util::Values` to the header of your DataWeave script.

_Introduced in DataWeave version 2.2.2._

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.4/dw-values-functions-attr">attr</a></p></td><td><p>This function creates a <code>PathElement</code> to use for selecting an XML attribute and populates the type’s <code>selector</code> field with the given string.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.4/dw-values-functions-field">field</a></p></td><td><p>This function creates a <code>PathElement</code> data type to use for selecting an <em>object field</em> and populates the type’s <code>selector</code> field with the given string.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.4/dw-values-functions-index">index</a></p></td><td><p>This function creates a <code>PathElement</code> data type to use for selecting an <em>array element</em> and populates the type’s <code>selector</code> field with the specified index.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.4/dw-values-functions-mask">mask</a></p></td><td><p>This <code>mask</code> function replaces all <em>simple</em> elements that match the specified criteria.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.4/dw-values-functions-update">update</a></p></td><td><p>This <code>update</code> function updates a field in an object with the specified string value.</p></td></tr></tbody></table>

## Types

- [Values Types](https://docs.mulesoft.com/dataweave/2.4/dw-values-types)
