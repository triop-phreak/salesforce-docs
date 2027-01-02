---
product: Release Notes
version: master
---

# APIkit for OData v4 for Mule 4 1.5.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## August 12, 2024

## What’s New

- You can now use the new
  [`searchFieldsAsType` search transformation option](../../apikit/latest/apikit-odatav4-extension-reference)
  to typecast columns to `TEXT` in the `WHERE` clauses to improve the `$search` operation with
  PostgreSQL databases.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>APikit for OData v4 no longer makes PostgreSQL DB throw an error for non-text-based columns during comparison if using the <code>$search</code> operation.</p></div></div></td><td><div><div><p>W-14645981</p></div></div></td></tr></tbody></table>

## See Also

- [APIkit for OData V4](../../apikit/latest/apikit-4-for-odatav4)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
