---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c3b94f5e70b568fca1b627d2abb6dd7c05ed2f49eeb1df21f4311c4d415b1219
title: APIkit for OData v4 for Mule 4 1.4.1 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-odata-4-1.4.1.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-odata-4-1.4.1
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0577c69aacffaea2cdb5b057f66329c0b73d854bb818380ccb0967a1011cb96e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for OData v4 for Mule 4 1.4.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## June 10, 2024

## What’s New

- APIkit for OData v4 1.4.1 introduces the
  [`Date Transform Type` parameter](https://docs.mulesoft.com/apikit/latest/apikit-odatav4-transform-to-sql-operation)
  in the `transform to sql select` operation, enabling the seamless transformation of
  `Date/DateTime` OData parameters to either `strings` or `java.time` objects enhancing data
  consistency and reducing manual coding effort.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.9.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The query parameters that the <code>Transform to SQL Select</code> operation generates now handle the correct <code>date/datetime</code> values.</p></div></div></td><td><div><div><p>W-15954804</p></div></div></td></tr></tbody></table>

## See Also

- [APIkit for OData V4](https://docs.mulesoft.com/apikit/latest/apikit-4-for-odatav4)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
