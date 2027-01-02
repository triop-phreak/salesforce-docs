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
  [APIkit for OData v2 Module Reference](../../apikit/latest/apikit-odatav2-extension-reference).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>APIkit for OData no longer pluralizes <code>EntityType</code> names by automatically appending an "s" to create <code>EntitySet</code> names.</p></div></div></td><td><div><div><p>W-20133725</p></div></div></td></tr></tbody></table>

## See Also

- [APIkit for OData v2](../../apikit/latest/apikit-4-for-odatav2)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
