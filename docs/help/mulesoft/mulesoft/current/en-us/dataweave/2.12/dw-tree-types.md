---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 28e1ac4c00a8053fc2edf5272bc983e92cf8aa68e006a65c5fc47d9ee08ab231
title: Tree Types (dw::util::Tree)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-tree-types.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-tree-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2bf9622b2ca3e19e727c73c62a97caebff2b47940a05576a48f7e1fb611a334f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
---

# Tree Types (dw::util::Tree)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p><code>type Path = Array&lt;PathElement&gt;</code></p></div></div></td><td><div><div><p>Type that consists of an array of <code>PathElement</code> values that identify the location of a node in a tree. An example is <code>[{kind: OBJECT_TYPE, selector: "user", namespace: null}, {kind: ATTRIBUTE_TYPE, selector: "name", namespace: null}] as Path</code>.</p></div><div><p><em>Introduced in DataWeave version 2.2.2.</em></p></div></div></td></tr><tr><td><p>PathElement</p></td><td><div><div><p><code>type PathElement = {| kind: "Object" | "Attribute" | "Array", selector: String | Number, namespace: Namespace | Null |}</code></p></div></div></td><td><div><div><p>Type that represents a selection of a node in a path. An example is <code>{kind: ARRAY_TYPE, selector: "name", namespace: null} as PathElement</code>.</p></div><div><p><em>Introduced in DataWeave version 2.2.2.</em></p></div></div></td></tr></tbody></table>
