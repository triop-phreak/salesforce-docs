---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b62364a54f19a2b9c57c57de09f956d52fefa2bc6bcbdbbbc21ff5b595edc490
title: xsiType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-core-functions-xsitype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-core-functions-xsitype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: da496d4594aecef3da5a62bfb74a48b4efacf40a9f5e3087161e98a617988c3d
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

# xsiType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## xsiType(name: String, namespace: Namespace)

Creates a `xsi:type` type attribute. This method returns an object, so it must be used with dynamic
attributes.

_Introduced in DataWeave version 2.2.2._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>name</code></p></td><td><p>The name of the schema <code>type</code> that is referenced without the prefix.</p></td></tr><tr><td><p><code>namespace</code></p></td><td><p>The namespace of that type.</p></td></tr></tbody></table>

### Example

This example shows how the `xsiType` behaves under different inputs.

#### Source

```DataWeave
%dw 2.0
output application/xml
ns acme http://acme.com
---
  {
      user @((xsiType("user", acme))): {
          name: "Peter",
          lastName: "Parker"
      }
  }
```

#### Output

```Xml
<?xml version='1.0' encoding='UTF-8'?>
 <user xsi:type="acme:user" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:acme="http://acme.com">
     <name>Peter</name>
     <lastName>Parker</lastName>
 </user>
```
