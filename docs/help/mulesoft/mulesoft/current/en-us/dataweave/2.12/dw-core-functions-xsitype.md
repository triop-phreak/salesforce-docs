---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7121e4af05fc26247db6bbdebade9f5835495853b06758b2f70bed4ef713e53e
title: xsiType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-core-functions-xsitype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-core-functions-xsitype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 20383166840f83a1bcc8cb9798a295db9753306377a76576a03c17d5107e2640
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
