---
product: Release Notes
version: master
---

# APIkit for OData v4 for Mule 4 1.4.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## June 10, 2024

## What’s New

- APIkit for OData v4 1.4.1 introduces the
  [`Date Transform Type` parameter](../../apikit/latest/apikit-odatav4-transform-to-sql-operation)
  in the `transform to sql select` operation, enabling the seamless transformation of
  `Date/DateTime` OData parameters to either `strings` or `java.time` objects enhancing data
  consistency and reducing manual coding effort.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The query parameters that the <code>Transform to SQL Select</code> operation generates now handle the correct <code>date/datetime</code> values.</p></div></div></td><td><div><div><p>W-15954804</p></div></div></td></tr></tbody></table>

## See Also

- [APIkit for OData V4](../../apikit/latest/apikit-4-for-odatav4)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
