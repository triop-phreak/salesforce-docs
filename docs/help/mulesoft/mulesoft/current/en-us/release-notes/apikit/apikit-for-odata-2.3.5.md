---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 042adbd582afe2cbe104efb65baec5a5695f85978873c24d63eadcc8c5a75cea
title: APIkit for OData v2 2.3.5 for Mule 4 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-odata-2.3.5.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-odata-2.3.5
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 97dbd48332c13cae714fd39e6c24a36c3645b0b8c76770afd99b77645ae75235
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for OData v2 2.3.5 for Mule 4 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## January 23, 2026

## What’s New

- APIkit for OData introduces new RAML annotations `odata.entitySet` and `odata.entitySetEnabled` to
  enhance control over the pluralization of entity set names in OData services. For more
  information, see
  [APIkit for OData v2 Module Reference](https://docs.mulesoft.com/apikit/latest/apikit-odatav2-extension-reference).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>APIkit for OData no longer pluralizes <code>EntityType</code> names by automatically appending an "s" to create <code>EntitySet</code> names.</p></div></div></td><td><div><div><p>W-20133725</p></div></div></td></tr></tbody></table>

## See Also

- [APIkit for OData v2](https://docs.mulesoft.com/apikit/latest/apikit-4-for-odatav2)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
