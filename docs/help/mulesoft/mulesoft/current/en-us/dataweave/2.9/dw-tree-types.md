---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1859e65b43ceb33e0da8383fe8f30a3f9d3cf97f57ca77389effa415eecabedf
title: Tree Types (dw::util::Tree)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-tree-types.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-tree-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bc5a5ef0754213fb3cb28abb85f912a3553e6462c33232b09679de9a8e32dddc
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.9"
latest: false
---
---
product: DataWeave
version: 2.9
---

# Tree Types (dw::util::Tree)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p><code>type Path = Array&lt;PathElement&gt;</code></p></div></div></td><td><div><div><p>Type that consists of an array of <code>PathElement</code> values that identify the location of a node in a tree. An example is <code>[{kind: OBJECT_TYPE, selector: "user", namespace: null}, {kind: ATTRIBUTE_TYPE, selector: "name", namespace: null}] as Path</code>.</p></div><div><p><em>Introduced in DataWeave version 2.2.2.</em></p></div></div></td></tr><tr><td><p>PathElement</p></td><td><div><div><p><code>type PathElement = {| kind: "Object" | "Attribute" | "Array", selector: String | Number, namespace: Namespace | Null |}</code></p></div></div></td><td><div><div><p>Type that represents a selection of a node in a path. An example is <code>{kind: ARRAY_TYPE, selector: "name", namespace: null} as PathElement</code>.</p></div><div><p><em>Introduced in DataWeave version 2.2.2.</em></p></div></div></td></tr></tbody></table>
