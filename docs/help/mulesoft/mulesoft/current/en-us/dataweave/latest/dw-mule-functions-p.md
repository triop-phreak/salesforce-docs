---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f0cd00196ada57ffea9bc823f1c7ed0d612fb180c139a1805f49f27de85036f0
title: p
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-mule-functions-p.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-mule-functions-p
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1ca5ce0153f41046f0e6b33ec41f323d488ced7dd7757395104fb2a0011b0b37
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
