---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7e12a5772950879337b2018c3392e9553f9260d38f7b865c525c257878c44dc7
title: Tree (dw::util::Tree)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-tree.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-tree
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f540f52e07c19a7312d3cd0607dca91cb676d79a987cc51ab6db6496919cec33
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

# Tree (dw::util::Tree)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This utility module provides functions for handling values as tree-data structures.

To use this module, you must import it to your DataWeave code, for example, by adding the line
`import * from dw::util::Tree` to the header of your DataWeave script.

_Introduced in DataWeave version 2.2.2._

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-tree-functions-asexpressionstring">asExpressionString</a></p></td><td><p>Transforms a <code>Path</code> value into a string representation of the path.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-tree-functions-filterarrayleafs">filterArrayLeafs</a></p></td><td><p>Applies a filtering expression to leaf or <code>Path</code> values of an array.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-tree-functions-filterobjectleafs">filterObjectLeafs</a></p></td><td><p>Applies a filtering expression to leaf or <code>Path</code> values of keys in an object.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-tree-functions-filtertree">filterTree</a></p></td><td><p>Filters the value or path of nodes in an input based on a specified <code>criteria</code>.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-tree-functions-isarraytype">isArrayType</a></p></td><td><p>Returns <code>true</code> if the provided <code>Path</code> value is an <code>ARRAY_TYPE</code> expression.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-tree-functions-isattributetype">isAttributeType</a></p></td><td><p>Returns <code>true</code> if the provided <code>Path</code> value is an <code>ATTRIBUTE_TYPE</code> expression.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-tree-functions-isobjecttype">isObjectType</a></p></td><td><p>Returns <code>true</code> if the provided <code>Path</code> value is an <code>OBJECT_TYPE</code> expression.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-tree-functions-mapleafvalues">mapLeafValues</a></p></td><td><p>Maps the terminal (leaf) nodes in the tree.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/latest/dw-tree-functions-nodeexists">nodeExists</a></p></td><td><p>Returns <code>true</code> if any node in a given tree validates against the specified criteria.</p></td></tr></tbody></table>

## Variables

- [Tree Variables](https://docs.mulesoft.com/dataweave/latest/dw-tree-variables)

## Types

- [Tree Types](https://docs.mulesoft.com/dataweave/latest/dw-tree-types)
