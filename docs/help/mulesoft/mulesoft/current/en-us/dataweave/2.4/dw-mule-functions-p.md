---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 35c1ef7bc417e184c14669e8b3f2bd8e41b0b6919ab284f7402ef5877e693320
title: p
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-mule-functions-p.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-mule-functions-p
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 52a17aab21b937166748fe3c6ab579a63122aa814232752fd86b4f07471a4ec2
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

# p

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## p(propertyName: String): String

This function returns a string that identifies the value of one of these input properties: Mule
property placeholders, System properties, or Environment variables.

For more on this topic, see
[Configure Properties](https://docs.mulesoft.com/mule-runtime/latest/configuring-properties).

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>propertyName</code></p></td><td><p>A string that identifies property.</p></td></tr></tbody></table>

### Example

This example logs the value of the property `http.port` in a Logger component.

#### Source

```xml
<flow name="simple">
 <logger level="INFO" doc:name="Logger"
   message="#[Mule::p('http.port')]"/>
</flow>
```
